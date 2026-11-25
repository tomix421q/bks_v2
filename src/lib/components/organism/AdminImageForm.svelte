<!--
	Upload form of one image on the Vzhľad page: preview of the current image (or a note that the
	default is used), a file input, the error of the last upload and the save button. Without JS
	it is a plain multipart form; with JS the file input is cleared after a successful upload.
-->
<script lang="ts">
	import { enhance } from '$app/forms';
	import { ADMIN_APPEARANCE_PAGE as P } from '$lib/content/admin';
	import type { AdminFormAnswer } from '$lib/utils/adminForm';
	import { saveStatus } from '$lib/utils/saveStatus.svelte';
	import { cn } from '$lib/utils';
	import AdminPanel from '$lib/components/atoms/AdminPanel.svelte';
	import SaveButton from '$lib/components/atoms/SaveButton.svelte';
	import { FIELD_INPUT_CLASS } from '$lib/components/atoms/field';

	type Props = {
		/** Name of the form action (`?/<action>`) and key of the form in the page. */
		action: string;
		heading: string;
		lead: string;
		previewAlt: string;
		/** Current image, `null` while the default is used. */
		current: { src: string; srcset?: string } | null;
		/** Image shown (with a note) until the owner uploads one. */
		fallbackSrc: string;
		/** Box of the preview, e.g. the crop the public page uses. */
		previewClass: string;
		answer: AdminFormAnswer | null | undefined;
	};

	let { action, heading, lead, previewAlt, current, fallbackSrc, previewClass, answer }: Props =
		$props();

	const save = saveStatus();
	const error = $derived(answer?.form === action ? answer.errors?.file : undefined);
	const inputId = $derived(`${action}-file`);
	const errorId = $derived(`${action}-error`);
</script>

<AdminPanel {heading} {lead}>
	<img
		src={current?.src ?? fallbackSrc}
		srcset={current?.srcset}
		sizes="320px"
		alt={previewAlt}
		class={cn('max-w-full rounded-xl border border-border bg-card object-contain', previewClass)}
	/>
	{#if !current}
		<p class="mt-2 text-sm text-muted-foreground">{P.defaultNote}</p>
	{/if}

	<form
		method="POST"
		action="?/{action}"
		enctype="multipart/form-data"
		data-save-key={action}
		data-reset-on-save
		use:enhance={save.submit}
		class="mt-6"
	>
		<label class="block text-base font-medium" for={inputId}>{P.fileLabel}</label>
		<p class="mt-1 text-sm text-muted-foreground">{P.fileHint}</p>
		<input
			id={inputId}
			type="file"
			name="file"
			accept="image/jpeg,image/png,image/webp,image/avif,image/heic,image/heif"
			required
			aria-invalid={error ? 'true' : undefined}
			aria-describedby={error ? errorId : undefined}
			class={cn(
				FIELD_INPUT_CLASS,
				'cursor-pointer py-2.5 file:mr-4 file:cursor-pointer file:rounded-full file:border-0 file:bg-secondary file:px-4 file:py-1.5 file:text-sm file:font-medium file:text-secondary-foreground'
			)}
		/>
		{#if error}
			<p id={errorId} role="alert" class="mt-2 text-sm text-destructive">{error}</p>
		{/if}
		<SaveButton status={save.statusOf(action, answer)} class="mt-4" />
	</form>
</AdminPanel>
