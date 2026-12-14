<script lang="ts">
	import { GALLERY_TEXT, PAGES, ROUTES, UI_TEXT } from '$lib/content/site';
	import Button from '$lib/components/atoms/Button.svelte';
	import GlassCard from '$lib/components/atoms/GlassCard.svelte';
	import SeoHead from '$lib/components/atoms/SeoHead.svelte';
	import PageIntro from '$lib/components/atoms/PageIntro.svelte';
	import WorkGrid from '$lib/components/organism/WorkGrid.svelte';

	let { data } = $props();

	const P = PAGES.gallery;
	const gallery = $derived(data.gallery);
	// Photos on the first screen load at once, the rest lazily.
	const EAGER = 3;
</script>

<SeoHead seo={data.seo} title={P.seoTitle} description={P.description} />

{#snippet similarProject()}
	<GlassCard class="flex w-full flex-col items-start justify-center gap-5 p-6 md:p-8">
		<p class="text-heading">{GALLERY_TEXT.similarProject}</p>
		<Button href={ROUTES.contact} arrow>{UI_TEXT.cta.primary}</Button>
	</GlassCard>
{/snippet}

<PageIntro title={P.title} lead={P.lead} />

<section class="page-container pt-after-intro pb-section-lg">
	<h2 class="sr-only">{P.listHeading}</h2>
	{#if gallery.photos.length}
		<!-- Only after the last batch, so it never sits in the middle of the wall. -->
		<WorkGrid
			photos={gallery.photos}
			eagerCount={EAGER}
			tail={gallery.hasMore ? undefined : similarProject}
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
