<script lang="ts">
	import { PAGES, PHOTOS, UI_TEXT, type Photo } from '$lib/content/site';
	import FactList from '$lib/components/atoms/FactList.svelte';
	import SeoHead from '$lib/components/atoms/SeoHead.svelte';
	import PageIntro from '$lib/components/atoms/PageIntro.svelte';
	import PhotoTile from '$lib/components/atoms/PhotoTile.svelte';
	import { RICH_TEXT_CLASS } from '$lib/components/atoms/prose';
	import { fillPhotos } from '$lib/utils/photos';

	let { data } = $props();

	const P = PAGES.about;
	const ABOUT_SIZES = '(min-width: 768px) 20vw, 45vw';
	// The photos the owner uploaded on the Vzhľad page; a slot without one takes gallery photo 4
	// or 5 (so it differs from the home page), and an empty gallery keeps the placeholders.
	const fallback = $derived(fillPhotos(data.photos.slice(3, 5), [PHOTOS[1], PHOTOS[4]], 2));
	const [first, second] = $derived(
		data.appearance.about.map((uploaded, i): Photo =>
			uploaded
				? {
						...uploaded,
						sizes: ABOUT_SIZES,
						title: UI_TEXT.hero.uploadedTitle,
						alt: UI_TEXT.hero.uploadedAlt
					}
				: fallback[i].srcset
					? { ...fallback[i], sizes: ABOUT_SIZES }
					: fallback[i]
		)
	);
</script>

<SeoHead seo={data.seo} title={P.seoTitle} description={P.description} />

<PageIntro title={P.heading} />

<section class="web-container pt-after-intro pb-24 md:pb-40">
	<div class="grid gap-12 md:grid-cols-12 md:gap-8">
		<!-- aboutHtml comes from the seed or from the admin, which sanitizes it on save (saveAbout). -->
		<div class="{RICH_TEXT_CLASS} max-w-[65ch] md:col-span-6">
			<!-- eslint-disable-next-line svelte/no-at-html-tags -->
			{@html data.content.aboutHtml}
		</div>
		<div class="grid grid-cols-2 gap-1.5 md:col-span-5 md:col-start-8">
			<PhotoTile photo={first} class="aspect-[3/4]" />
			<PhotoTile photo={second} class="mt-12 aspect-[3/4]" />
		</div>
	</div>
	<!-- Full width, so a long figure such as "30–40 %" has room on one line. -->
	<div class="mt-16 border-t border-grout pt-10 md:mt-24 md:pt-14">
		<FactList facts={data.content.facts} />
	</div>
</section>
