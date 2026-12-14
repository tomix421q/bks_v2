<script lang="ts">
	import { PAGES, PHOTOS, ROUTES, UI_TEXT, type Photo } from '$lib/content/site';
	import Button from '$lib/components/atoms/Button.svelte';
	import SeoHead from '$lib/components/atoms/SeoHead.svelte';
	import FactList from '$lib/components/atoms/FactList.svelte';
	import SectionHeader from '$lib/components/atoms/SectionHeader.svelte';
	import ServiceList from '$lib/components/atoms/ServiceList.svelte';
	import Hero from '$lib/components/organism/Hero.svelte';
	import WorkGrid from '$lib/components/organism/WorkGrid.svelte';

	let { data } = $props();

	const P = PAGES.home;
	// The main photo the owner uploaded; it is the LCP element, so no lazy loading (see Hero).
	// Without an upload the first placeholder stands in, as before.
	const heroPhoto = $derived<Photo>(
		data.appearance.hero
			? {
					...data.appearance.hero,
					title: UI_TEXT.hero.uploadedTitle,
					alt: UI_TEXT.hero.uploadedAlt
				}
			: PHOTOS[0]
	);
</script>

<SeoHead seo={data.seo} title={P.seoTitle} description={P.description} />

<Hero title={data.content.tagline} lead={data.content.introText} photo={heroPhoto} />

{#if data.content.facts.length}
	<div class="web-container">
		<div class="web-section">
			<FactList facts={data.content.facts} />
		</div>
	</div>
{/if}

<section class="web-container">
	<div class="web-section">
		<SectionHeader title={P.servicesHeading} class="mb-[clamp(1.25rem,4vw,3rem)]">
			{#snippet actions()}
				<Button variant="line" href={ROUTES.services}>{UI_TEXT.cta.servicesAll}</Button>
			{/snippet}
		</SectionHeader>
		<ServiceList services={data.content.services} />
	</div>
</section>

{#if data.workPreview.length}
	<section class="web-container">
		<div class="web-section">
			<SectionHeader title={P.workHeading} lead={P.workLead} class="mb-[clamp(1.25rem,4vw,3rem)]">
				{#snippet actions()}
					<Button variant="line" href={ROUTES.gallery}>{UI_TEXT.cta.galleryAll}</Button>
				{/snippet}
			</SectionHeader>
			<WorkGrid photos={data.workPreview} tail />
		</div>
	</section>
{/if}

<section class="web-container">
	<div class="grid justify-items-start gap-8 web-section pb-[clamp(4rem,12vw,9rem)]">
		<h2 class="max-w-[18ch] type-display text-section">{P.closingHeading}</h2>
		<Button variant="tile" href={ROUTES.contact}>{UI_TEXT.cta.primary}</Button>
	</div>
</section>
