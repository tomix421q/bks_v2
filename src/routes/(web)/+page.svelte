<script lang="ts">
	import { PAGES, PHOTOS, ROUTES, UI_TEXT, type Photo } from '$lib/content/site';
	import Button from '$lib/components/atoms/Button.svelte';
	import SeoHead from '$lib/components/atoms/SeoHead.svelte';
	import FactList from '$lib/components/atoms/FactList.svelte';
	import PageIntro from '$lib/components/atoms/PageIntro.svelte';
	import Reveal from '$lib/components/atoms/Reveal.svelte';
	import SectionHeader from '$lib/components/atoms/SectionHeader.svelte';
	import ServiceList from '$lib/components/atoms/ServiceList.svelte';
	import PhotoCollage from '$lib/components/organism/PhotoCollage.svelte';
	import WorkGrid from '$lib/components/organism/WorkGrid.svelte';
	import { fillPhotos } from '$lib/utils/photos';

	let { data } = $props();

	const P = PAGES.home;
	// Width of the first collage slot (see PhotoCollage): 52 % of the screen, 28 % from md.
	const HERO_SIZES = '(min-width: 768px) 28vw, 52vw';
	// Collage order after concept D: main photo first, then pinned photos.
	// The uploaded hero photo takes the first slot; it is an LCP candidate, so no lazy loading.
	const heroPhoto = $derived<Photo>(
		data.appearance.hero
			? {
					...data.appearance.hero,
					sizes: HERO_SIZES,
					title: UI_TEXT.hero.uploadedTitle,
					alt: UI_TEXT.hero.uploadedAlt
				}
			: PHOTOS[0]
	);
	// Slots 2–4: the first photos of the gallery (pinned ones first), so the owner changes them by
	// pinning photos. Empty slots keep the placeholders. `sizes` is the width of each slot.
	const SLOT_SIZES = [
		'(min-width: 768px) 30vw, 64vw',
		'(min-width: 768px) 22vw, 34vw',
		'(min-width: 768px) 36vw, 48vw'
	];
	const otherPhotos = $derived(
		fillPhotos(data.workPreview.slice(0, 3), [PHOTOS[2], PHOTOS[1], PHOTOS[3]], 3).map((p, i) =>
			p.srcset ? { ...p, sizes: SLOT_SIZES[i] } : p
		)
	);
	const collage = $derived([heroPhoto, ...otherPhotos]);
</script>

<SeoHead seo={data.seo} title={P.seoTitle} description={P.description} />

<PhotoCollage photos={collage} label={UI_TEXT.collageLabel}>
	{#snippet intro()}
		<PageIntro
			title={data.content.tagline}
			lead={data.content.introText}
			eyebrow="{UI_TEXT.hero.eyebrow} · {data.content.company.serviceArea}"
		>
			{#snippet actions()}
				<Button href={ROUTES.contact} size="lg" arrow>{UI_TEXT.cta.primary}</Button>
				<Button href={ROUTES.gallery} variant="glass" size="lg">{UI_TEXT.cta.galleryAll}</Button>
			{/snippet}
		</PageIntro>
	{/snippet}
</PhotoCollage>

<section class="page-container mt-section">
	<SectionHeader title={P.servicesHeading} class="mb-stack">
		{#snippet actions()}
			<Button href={ROUTES.services} variant="link" arrow>{UI_TEXT.cta.servicesAll}</Button>
		{/snippet}
	</SectionHeader>
	<ServiceList services={data.content.services} />
</section>

{#if data.workPreview.length}
	<section class="page-container mt-section-lg">
		<SectionHeader title={P.workHeading} lead={P.workLead} class="mb-stack">
			{#snippet actions()}
				<Button href={ROUTES.gallery} variant="glass" arrow>{UI_TEXT.cta.galleryAll}</Button>
			{/snippet}
		</SectionHeader>
		<WorkGrid photos={data.workPreview} />
	</section>
{/if}

<section class="page-container mt-section-lg pb-section-lg">
	<SectionHeader eyebrow={P.whyLabel} title={PAGES.about.heading} size="statement" />
	<div class="mt-stack"><FactList facts={data.content.facts} /></div>
	<Reveal class="mt-stack">
		<Button href={ROUTES.about} variant="glass" arrow>{UI_TEXT.cta.aboutMore}</Button>
	</Reveal>
</section>
