<script lang="ts">
	import { GALLERY_TEXT, PAGES, ROUTES } from '$lib/content/site';
	import Button from '$lib/components/atoms/Button.svelte';
	import SeoHead from '$lib/components/atoms/SeoHead.svelte';
	import PageIntro from '$lib/components/atoms/PageIntro.svelte';
	import WorkGrid from '$lib/components/organism/WorkGrid.svelte';

	let { data } = $props();

	const P = PAGES.gallery;
	const gallery = $derived(data.gallery);
	// Photos on the first screen load at once, the rest lazily.
	const EAGER = 3;
	// The first photo and then every 10th is big (spec L-Q5).
	const BIG_EVERY = 10;
</script>

<SeoHead seo={data.seo} title={P.seoTitle} description={P.description} />

<PageIntro title={P.title} lead={P.lead} />

<section class="web-container pt-after-intro pb-section-lg">
	<h2 class="sr-only">{P.listHeading}</h2>
	{#if gallery.photos.length}
		<!-- The contact tile comes only after the last batch, so it never sits in the middle of the wall. -->
		<WorkGrid
			photos={gallery.photos}
			eagerCount={EAGER}
			bigEvery={BIG_EVERY}
			tail={!gallery.hasMore}
		/>
		{#if gallery.hasMore}
			<!-- A plain link: works without JS, and keeps the scroll position with JS. -->
			<nav
				aria-label={GALLERY_TEXT.moreLabel}
				class="mt-12 flex justify-center"
				data-sveltekit-noscroll
				data-sveltekit-keepfocus
			>
				<Button variant="glass" href="?strana={gallery.page + 1}">{GALLERY_TEXT.more}</Button>
			</nav>
		{/if}
	{:else}
		<div class="py-section text-center">
			<p class="text-lg text-muted-foreground">{GALLERY_TEXT.empty}</p>
			<div class="mt-6">
				<Button href={ROUTES.contact} arrow>{GALLERY_TEXT.emptyContact}</Button>
			</div>
		</div>
	{/if}
</section>
