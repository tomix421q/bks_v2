<script lang="ts">
	import { PAGES } from '$lib/content/site';
	import PageIntro from '$lib/components/atoms/PageIntro.svelte';
	import SectionHeader from '$lib/components/atoms/SectionHeader.svelte';
	import SeoHead from '$lib/components/atoms/SeoHead.svelte';
	import ServiceWall from '$lib/components/organism/ServiceWall.svelte';

	let { data } = $props();

	const P = PAGES.services;
</script>

<SeoHead seo={data.seo} title={P.seoTitle} description={P.description} />

<PageIntro title={P.title} lead={P.lead} />

<section class="web-container pt-after-intro">
	<h2 class="sr-only">{P.listHeading}</h2>
	<ServiceWall services={data.content.services} />
</section>

{#if data.content.extras.length}
	<section class="web-container pt-section pb-section-lg">
		<SectionHeader title={P.extrasHeading} class="mb-6" />
		<ul class="flex flex-wrap gap-[3px]">
			{#each data.content.extras as e (e)}
				<li
					class="glaze flex min-h-28 grow basis-64 items-end rounded-[2px] p-5 text-lg leading-snug text-balance md:p-6"
				>
					{e}
				</li>
			{/each}
		</ul>
	</section>
{/if}
