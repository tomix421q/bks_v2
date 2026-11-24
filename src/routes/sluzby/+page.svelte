<script lang="ts">
	import { EXTRAS, PAGES, ROUTES, SERVICES, UI_TEXT, pageTitle } from '$lib/content/site';
	import PageIntro from '$lib/components/atoms/PageIntro.svelte';
	import Pill from '$lib/components/atoms/Pill.svelte';
	import ServiceList from '$lib/components/atoms/ServiceList.svelte';

	const P = PAGES.services;
</script>

<svelte:head>
	<title>{pageTitle(P.title)}</title>
</svelte:head>

<PageIntro title={P.title} lead={P.lead} />

<section class="page-container pt-16 md:pt-24">
	<h2 class="text-base font-medium">{P.listHeading}</h2>
	<div class="mt-4"><ServiceList services={SERVICES} /></div>
</section>

<section class="page-container pt-16 pb-24 md:pt-24 md:pb-40">
	<h2 class="text-heading">{P.extrasHeading}</h2>
	<ul class="mt-6 grid max-w-3xl gap-x-8 gap-y-2 text-lg text-muted-foreground sm:grid-cols-2">
		{#each EXTRAS as e (e)}<li>{e}</li>{/each}
	</ul>
	<div class="mt-8"><Pill href={ROUTES.contact} primary>{UI_TEXT.cta.primary}</Pill></div>
</section>
