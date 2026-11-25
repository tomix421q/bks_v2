import type { SubmitFunction } from '@sveltejs/kit';
import { browser } from '$app/environment';
import type { AdminFormAnswer } from './adminForm';

export type SaveStatus = 'idle' | 'saving' | 'saved';

const SAVED_MS = 2500;

/**
 * Tracks a form's save for SaveButton (after behzubrohlava): "saving" while the request runs,
 * "saved" for a moment after success. Only a submit from a SaveButton counts, so other buttons
 * (move, delete) show nothing. Forms in a list share one tracker and tell themselves apart with
 * `data-save-key`; read it with `statusOf(key)`. A form with `data-reset-on-save` is cleared
 * after a successful save (the "add" form); others keep what the owner typed.
 */
export function saveStatus() {
	let status = $state<SaveStatus>('idle');
	let key = $state<string | undefined>();
	let timer: ReturnType<typeof setTimeout> | undefined;

	const submit: SubmitFunction = ({ formElement, submitter }) => {
		if (!(submitter instanceof HTMLElement) || !('saveButton' in submitter.dataset)) return;

		clearTimeout(timer);
		key = formElement.dataset.saveKey;
		status = 'saving';

		return async ({ result, update }) => {
			await update({ reset: formElement.hasAttribute('data-reset-on-save') });

			if (result.type === 'success') {
				status = 'saved';
				timer = setTimeout(() => (status = 'idle'), SAVED_MS);
			} else status = 'idle';
		};
	};

	return {
		get status() {
			return status;
		},
		/**
		 * Pass the action answer too: without JS the page is only rendered on the server, so
		 * "Uložené" comes from the answer of the full-page submit.
		 */
		statusOf(formKey: string, answer?: AdminFormAnswer | null): SaveStatus {
			if (!browser) return answer?.form === formKey && answer.saved ? 'saved' : 'idle';
			return key === formKey ? status : 'idle';
		},
		submit
	};
}
