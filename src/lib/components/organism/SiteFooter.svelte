<!--
	Footer (direction Lesk): a hairline, then the "Ozvite sa" block on the plain stone. Left a large
	closing sentence (each page has its own, see `UI_TEXT.footer.closing`) with the main action,
	right the contact details. Then the legal line. No glass.
-->
<script lang="ts">
	import { page } from '$app/state';
	import { COMPANY, ROUTES, UI_TEXT, type CompanyInfo } from '$lib/content/site';
	import Button from '$lib/components/atoms/Button.svelte';
	import ContactDetails from './ContactDetails.svelte';

	let { company }: { company: CompanyInfo } = $props();

	const F = UI_TEXT.footer;

	// The invitation links to the contact page, so it is pointless there.
	const onContact = $derived(page.url.pathname === ROUTES.contact);
	const closing = $derived(F.closing[page.url.pathname] ?? F.title);

	const year = new Date().getFullYear();
</script>

<footer class="web-container">
	{#if !onContact}
		<div
			data-closing
			class="grid gap-10 border-t border-grout py-14 md:grid-cols-12 md:gap-8 md:py-20"
		>
			<div class="md:col-span-7">
				<p class="text-sm font-medium tracking-wide text-muted-foreground">{F.heading}</p>
				<h2 class="mt-4 max-w-[16ch] type-display text-section">{closing}</h2>
				<Button variant="tile" href={ROUTES.contact} class="mt-10 max-sm:w-full"
					>{UI_TEXT.cta.primary}</Button
				>
			</div>
			<ContactDetails {company} class="md:col-span-5 md:self-end" />
		</div>
	{/if}

	<div
		class="flex flex-col gap-2 border-t border-grout py-6 text-sm text-muted-foreground sm:flex-row sm:justify-between"
	>
		<p>© {year} {COMPANY.name}</p>
		<p>
			<a href={ROUTES.privacy} class="link-underline focus-ring">{F.privacy}</a>
		</p>
	</div>
</footer>
