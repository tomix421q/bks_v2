import { env } from '$env/dynamic/private';
import { createConsoleEmailSender } from './console';
import { createFormspreeSender } from './formspree';
import type { EmailSender } from './types';

let instance: EmailSender | undefined;

/**
 * App-wide sender: Formspree when FORMSPREE_FORM_ID is set, otherwise the console one, so dev and
 * tests never send anything real.
 */
export function emailSender(): EmailSender {
	if (!instance) {
		instance = env.FORMSPREE_FORM_ID
			? createFormspreeSender({ formId: env.FORMSPREE_FORM_ID })
			: createConsoleEmailSender();
	}
	return instance;
}
