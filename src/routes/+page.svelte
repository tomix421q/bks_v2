<script lang="ts">
	import { PAGES, PHOTOS, ROUTES, UI_TEXT, pageTitle } from '$lib/content/site';
	import FactList from '$lib/components/atoms/FactList.svelte';
	import PageIntro from '$lib/components/atoms/PageIntro.svelte';
	import Pill from '$lib/components/atoms/Pill.svelte';
	import ServiceList from '$lib/components/atoms/ServiceList.svelte';
	import PhotoCollage from '$lib/components/organism/PhotoCollage.svelte';
	import WorkGrid from '$lib/components/organism/WorkGrid.svelte';
	import { reveal } from '$lib/attachments/reveal';

	let { data } = $props();

	const P = PAGES.home;
	// Collage order after concept D: main photo first, then pinned photos.
	const collage = [PHOTOS[0], PHOTOS[2], PHOTOS[1], PHOTOS[3]];
	const workPreview = PHOTOS.slice(0, 6);
</script>

<svelte:head>
	<title>{pageTitle(P.title)}</title>
</svelte:head>

<PhotoCollage
	photos={collage}
	label={UI_TEXT.collageLabel}
	href={ROUTES.gallery}
	cta={{ href: ROUTES.contact, label: UI_TEXT.cta.primary }}
>
	{#snippet intro()}
		<PageIntro title={data.content.tagline} lead={data.content.introText} />
	{/snippet}
</PhotoCollage>

<section class="page-container mt-section">
	<h2 {@attach reveal()} class="text-base font-medium">{P.servicesHeading}</h2>
	<div class="mt-4"><ServiceList services={data.content.services} /></div>
</section>

<section class="page-container mt-section-lg">
	<div {@attach reveal()} class="mb-stack flex flex-wrap items-end justify-between gap-4">
		<div>
			<h2 class="text-heading">{P.workHeading}</h2>
			<p class="mt-1 text-base text-muted-foreground">{P.workLead}</p>
		</div>
		<Pill href={ROUTES.gallery}>{UI_TEXT.cta.galleryAll}</Pill>
	</div>
	<WorkGrid photos={workPreview} href={ROUTES.gallery} />
</section>

<section class="page-container mt-section-lg pb-section-lg">
	<div {@attach reveal()}>
		<p class="text-base text-muted-foreground">{P.whyLabel}</p>
		<h2 class="mt-2 max-w-[18ch] text-statement">{PAGES.about.heading}</h2>
	</div>
	<div class="mt-stack"><FactList facts={data.content.facts} /></div>
	<div {@attach reveal()} class="mt-stack">
		<Pill href={ROUTES.about}>{UI_TEXT.cta.aboutMore}</Pill>
	</div>
</section>
