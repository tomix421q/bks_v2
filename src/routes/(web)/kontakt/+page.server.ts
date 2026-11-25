import { fail } from '@sveltejs/kit';
import { receiveInquiry } from '$lib/server/inquiry';
import type { Actions } from './$types';

export const actions: Actions = {
	default: async ({ request, getClientAddress }) => {
		const result = await receiveInquiry(await request.formData(), getClientAddress());

		switch (result.status) {
			case 'ok':
				return { status: 'ok' as const };
			case 'invalid':
				return fail(400, result);
			case 'rate_limited':
				return fail(429, result);
			case 'send_failed':
				return fail(502, result);
		}
	}
};
