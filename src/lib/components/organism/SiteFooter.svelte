<!--
	Footer (direction Lesk): a hairline, then the closing block on the plain stone (no label above
	the heading, spec § 3.2). Left a large
	closing sentence (each page has its own, see `UI_TEXT.footer.closing`) with the main action,
	right the contact details. Then the small legal line (copyright, privacy, and the developer
	credit from `SITE_CREDIT` when set). No glass.
-->
<script lang="ts">
	import { page } from '$app/state';
	import { COMPANY, ROUTES, SITE_CREDIT, UI_TEXT, type CompanyInfo } from '$lib/content/site';
	import Button from '$lib/components/atoms/Button.svelte';
	import { bindPrepositions } from '$lib/utils/prepositions';
	import ContactDetails from './ContactDetails.svelte';

	let { company }: { company: CompanyInfo } = $props();

	const F = UI_TEXT.footer;

	// The invitation links to the contact page, so it is pointless there.
	const onContact = $derived(page.url.pathname === ROUTES.contact);
	const closing = $derived(bindPrepositions(F.closing[page.url.pathname] ?? F.title));

	const year = new Date().getFullYear();
</script>

<footer class="web-container">
	{#if !onContact}
		<div
			data-closing
			class="grid gap-10 border-t border-grout py-14 md:grid-cols-12 md:gap-8 md:py-20"
		>
			<div class="md:col-span-7">
				<h2 class="max-w-[16ch] type-display text-section">{closing}</h2>
				<Button variant="tile" href={ROUTES.contact} class="mt-10 max-sm:w-full"
					>{UI_TEXT.cta.primary}</Button
				>
			</div>
			<ContactDetails {company} class="md:col-span-5 md:self-end" />
		</div>
	{/if}

	<!-- Legal line: small and quiet, one row that wraps on a phone; the credit sits at the far end. -->
	<div
		class="flex flex-wrap items-baseline gap-x-5 gap-y-2 border-t border-grout pt-5 pb-6 text-[0.8125rem] leading-snug text-muted-foreground"
	>
		<p>© {year} {COMPANY.name}</p>
		<a href={ROUTES.privacy} class="touch-target link-underline focus-ring">{F.privacy}</a>
		{#if SITE_CREDIT}
			<p class="sm:ml-auto">
				{F.creditPrefix}
				<a
					href={SITE_CREDIT.href}
					target="_blank"
					rel="noopener"
					class="touch-target link-underline text-foreground focus-ring">{SITE_CREDIT.name}</a
				>
			</p>
		{/if}
	</div>
</footer>
