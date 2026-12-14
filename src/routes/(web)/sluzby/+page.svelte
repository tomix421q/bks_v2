<script lang="ts">
	import { PAGES, ROUTES, UI_TEXT } from '$lib/content/site';
	import PageIntro from '$lib/components/atoms/PageIntro.svelte';
	import SeoHead from '$lib/components/atoms/SeoHead.svelte';
	import Button from '$lib/components/atoms/Button.svelte';
	import ServiceList from '$lib/components/atoms/ServiceList.svelte';
	import { reveal } from '$lib/attachments/reveal';

	let { data } = $props();

	const P = PAGES.services;
</script>

<SeoHead seo={data.seo} title={P.seoTitle} description={P.description} />

<PageIntro title={P.title} lead={P.lead} />

<section class="page-container pt-after-intro">
	<h2 {@attach reveal()} class="text-base font-medium">{P.listHeading}</h2>
	<div class="mt-4"><ServiceList services={data.content.services} /></div>
</section>

<section class="page-container pt-section pb-section-lg">
	<div {@attach reveal()}>
		<h2 class="text-heading">{P.extrasHeading}</h2>
		<ul class="mt-6 grid max-w-3xl gap-x-10 text-lg text-muted-foreground sm:grid-cols-2">
			{#each data.content.extras as e (e)}
				<li class="border-t border-hairline py-3">{e}</li>
			{/each}
		</ul>
	</div>
	<div {@attach reveal()} class="mt-stack">
		<Button href={ROUTES.contact} size="lg" arrow>{UI_TEXT.cta.primary}</Button>
	</div>
</section>
