import { requireAdmin } from '$lib/server/auth';
import type { LayoutServerLoad } from './$types';

// Covers the placeholder sections without their own load. Pages with data load and actions
// call requireAdmin themselves too, because layout and page loads run in parallel.
export const load: LayoutServerLoad = ({ locals }) => {
	requireAdmin(locals);
};
