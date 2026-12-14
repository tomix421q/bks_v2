<script lang="ts">
	import { PAGES, PHOTOS } from '$lib/content/site';
	import FactList from '$lib/components/atoms/FactList.svelte';
	import SeoHead from '$lib/components/atoms/SeoHead.svelte';
	import PageIntro from '$lib/components/atoms/PageIntro.svelte';
	import PhotoTile from '$lib/components/atoms/PhotoTile.svelte';
	import { RICH_TEXT_CLASS } from '$lib/components/atoms/prose';

	let { data } = $props();

	const P = PAGES.about;
	const [first, second] = [PHOTOS[1], PHOTOS[4]];
</script>

<SeoHead seo={data.seo} title={P.seoTitle} description={P.description} />

<PageIntro title={P.heading} />

<section class="page-container grid gap-8 pt-after-intro pb-24 md:grid-cols-12 md:pb-40">
	<div class="md:col-span-6">
		<!-- aboutHtml comes from the seed or from the admin, which sanitizes it on save (saveAbout). -->
		<div class={RICH_TEXT_CLASS}>
			<!-- eslint-disable-next-line svelte/no-at-html-tags -->
			{@html data.content.aboutHtml}
		</div>
		<div class="mt-8"><FactList facts={data.content.facts} /></div>
	</div>
	<div class="grid grid-cols-2 gap-4 md:col-span-5 md:col-start-8">
		<PhotoTile photo={first} class="aspect-[4/5]" />
		<PhotoTile photo={second} class="mt-16 aspect-[4/5]" />
	</div>
</section>
