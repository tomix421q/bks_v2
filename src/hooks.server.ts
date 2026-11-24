import type { ServerInit } from '@sveltejs/kit';
import { legacyRedirects } from '$lib/server/legacy-redirects';

// Seed draft texts on the first start so the website is never empty. The DB is imported lazily
// so importing the hooks (e.g. in tests) does not need a database.
export const init: ServerInit = async () => {
	const [{ db }, { seedSiteContent }] = await Promise.all([
		import('$lib/server/db'),
		import('$lib/server/content/seed')
	]);
	try {
		await seedSiteContent(db);
	} catch (error) {
		throw new Error('Seeding site content failed. Run `bun run db:migrate` before starting.', {
			cause: error
		});
	}
};

// Compose further handles (e.g. the /admin guard) with `sequence` from '@sveltejs/kit/hooks'.
export const handle = legacyRedirects;
