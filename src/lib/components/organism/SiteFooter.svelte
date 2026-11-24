<!--
	Footer: the "Ozvite sa" contact block in one large glass card over the marble (big phone
	number, e-mail, actions), then the legal line.
-->
<script lang="ts">
	import { COMPANY, ROUTES, UI_TEXT, type CompanyInfo } from '$lib/content/site';
	import Button from '$lib/components/atoms/Button.svelte';
	import Eyebrow from '$lib/components/atoms/Eyebrow.svelte';
	import GlassCard from '$lib/components/atoms/GlassCard.svelte';
	import Reveal from '$lib/components/atoms/Reveal.svelte';

	let { company }: { company: CompanyInfo } = $props();

	const year = new Date().getFullYear();
	const social = $derived(
		[
			{ label: UI_TEXT.social.facebook, href: company.facebookUrl },
			{ label: UI_TEXT.social.instagram, href: company.instagramUrl }
		].filter((s): s is { label: string; href: string } => !!s.href)
	);
</script>

<footer class="page-container pb-10">
	<Reveal>
		<GlassCard interactive class="px-6 py-10 md:px-12 md:py-16">
			<Eyebrow text={UI_TEXT.footer.heading} />
			{#if company.phone}
				<p class="mt-5">
					<a
						href={company.phone.href}
						class="inline-block link-underline text-phone tabular-nums focus-ring"
						>{company.phone.display}</a
					>
				</p>
			{/if}
			{#if company.email}
				<p class="mt-2">
					<a
						href="mailto:{company.email}"
						class="link-underline text-lead text-muted-foreground focus-ring">{company.email}</a
					>
				</p>
			{/if}
			<div class="mt-8 flex flex-wrap gap-3">
				<Button href={ROUTES.contact} size="lg" arrow>{UI_TEXT.cta.primary}</Button>
				{#each social as s (s.label)}
					<Button href={s.href} variant="glass" size="lg" target="_blank" rel="noopener"
						>{s.label}</Button
					>
				{/each}
			</div>
		</GlassCard>
	</Reveal>

	<div
		class="mt-8 flex flex-col gap-2 px-2 text-sm text-muted-foreground sm:flex-row sm:justify-between"
	>
		<p>© {year} {COMPANY.name} · {UI_TEXT.footer.areaPrefix} {company.serviceArea}</p>
		<p>
			<a href={ROUTES.privacy} class="link-underline focus-ring">{UI_TEXT.footer.privacy}</a>
		</p>
	</div>
</footer>
