<!-- Footer with the "Ozvite sa" contact block: big phone number, e-mail, pill actions, legal line. -->
<script lang="ts">
	import { COMPANY, ROUTES, UI_TEXT, type CompanyInfo } from '$lib/content/site';
	import Pill from '$lib/components/atoms/Pill.svelte';

	let { company }: { company: CompanyInfo } = $props();

	const year = new Date().getFullYear();
	const social = $derived(
		[
			{ label: UI_TEXT.social.facebook, href: company.facebookUrl },
			{ label: UI_TEXT.social.instagram, href: company.instagramUrl }
		].filter((s): s is { label: string; href: string } => !!s.href)
	);
</script>

<footer class="bg-surface">
	<div class="page-container pt-section pb-12">
		<p class="text-base text-muted-foreground">{UI_TEXT.footer.heading}</p>
		{#if company.phone}
			<a
				href={company.phone.href}
				class="mt-2 inline-block link-underline text-phone tabular-nums focus-ring"
				>{company.phone.display}</a
			>
		{/if}
		{#if company.email}
			<p class="mt-1">
				<a
					href="mailto:{company.email}"
					class="link-underline text-lead text-muted-foreground focus-ring">{company.email}</a
				>
			</p>
		{/if}
		<div class="mt-6 flex flex-wrap gap-3">
			<Pill href={ROUTES.contact} primary>{UI_TEXT.cta.primary}</Pill>
			{#each social as s (s.label)}
				<Pill href={s.href}>{s.label}</Pill>
			{/each}
		</div>

		<div class="mt-16 flex flex-col gap-2 text-sm text-muted-foreground">
			<p>© {year} {COMPANY.name} · {UI_TEXT.footer.areaPrefix} {company.serviceArea}</p>
			<p>
				<a href={ROUTES.privacy} class="link-underline focus-ring">{UI_TEXT.footer.privacy}</a>
			</p>
		</div>
	</div>
</footer>
