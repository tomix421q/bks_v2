<script lang="ts">
	import { FACTS, PAGES, PHOTOS, ROUTES, SERVICES, UI_TEXT, pageTitle } from '$lib/content/site';
	import FactList from '$lib/components/atoms/FactList.svelte';
	import PageIntro from '$lib/components/atoms/PageIntro.svelte';
	import Pill from '$lib/components/atoms/Pill.svelte';
	import ServiceList from '$lib/components/atoms/ServiceList.svelte';
	import PhotoCollage from '$lib/components/organism/PhotoCollage.svelte';
	import WorkGrid from '$lib/components/organism/WorkGrid.svelte';

	const P = PAGES.home;
	// Collage order after concept D: main photo first, then pinned photos.
	const collage = [PHOTOS[0], PHOTOS[2], PHOTOS[1], PHOTOS[3]];
	const workPreview = PHOTOS.slice(0, 6);
</script>

<svelte:head>
	<title>{pageTitle(P.title)}</title>
</svelte:head>

<PageIntro title={P.slogan} lead={P.lead} />

<PhotoCollage photos={collage} label={UI_TEXT.collageLabel} href={ROUTES.gallery}>
	{#snippet action()}
		<Pill href={ROUTES.contact} primary>{UI_TEXT.cta.primary}</Pill>
	{/snippet}
</PhotoCollage>

<section class="page-container mt-16 md:mt-24">
	<h2 class="text-base font-medium">{P.servicesHeading}</h2>
	<div class="mt-4"><ServiceList services={SERVICES} /></div>
</section>

<section class="page-container mt-24 md:mt-32">
	<div class="mb-8 flex flex-wrap items-end justify-between gap-4">
		<div>
			<h2 class="text-heading">{P.workHeading}</h2>
			<p class="mt-1 text-base text-muted-foreground">{P.workLead}</p>
		</div>
		<Pill href={ROUTES.gallery}>{UI_TEXT.cta.galleryAll}</Pill>
	</div>
	<WorkGrid photos={workPreview} href={ROUTES.gallery} />
</section>

<section class="page-container mt-24 pb-24 md:mt-40 md:pb-40">
	<p class="text-base text-muted-foreground">{P.whyLabel}</p>
	<h2 class="mt-2 max-w-[18ch] text-statement">{PAGES.about.heading}</h2>
	<div class="mt-8"><FactList facts={FACTS} /></div>
	<div class="mt-8"><Pill href={ROUTES.about}>{UI_TEXT.cta.aboutMore}</Pill></div>
</section>
