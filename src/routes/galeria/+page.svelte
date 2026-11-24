<script lang="ts">
	import { PAGES, PHOTOS, pageTitle } from '$lib/content/site';
	import PageIntro from '$lib/components/atoms/PageIntro.svelte';
	import WorkGrid from '$lib/components/organism/WorkGrid.svelte';

	const P = PAGES.gallery;
</script>

<svelte:head>
	<title>{pageTitle(P.title)}</title>
</svelte:head>

<PageIntro title={P.title} lead={P.lead} />

<section class="page-container pt-16 pb-24 md:pt-24 md:pb-40">
	<h2 class="sr-only">{P.listHeading}</h2>
	<WorkGrid photos={PHOTOS} />
</section>
