import { legacyRedirects } from '$lib/server/legacy-redirects';

// Compose further handles (e.g. the /admin guard) with `sequence` from '@sveltejs/kit/hooks'.
export const handle = legacyRedirects;
