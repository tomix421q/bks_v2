<script lang="ts">
	import { PAGES, PHOTOS, UI_TEXT, type Photo } from '$lib/content/site';
	import SeoHead from '$lib/components/atoms/SeoHead.svelte';
	import PageIntro from '$lib/components/atoms/PageIntro.svelte';
	import PhotoTile from '$lib/components/atoms/PhotoTile.svelte';
	import SectionHeader from '$lib/components/atoms/SectionHeader.svelte';
	import { RICH_TEXT_CLASS } from '$lib/components/atoms/prose';
	import { fillPhotos } from '$lib/utils/photos';
	import { bindPrepositions } from '$lib/utils/prepositions';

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

<section class="web-container pt-after-intro pb-12 md:pb-24">
	<div class="grid gap-12 md:grid-cols-12 md:gap-8">
		<!-- aboutHtml comes from the seed or from the admin, which sanitizes it on save (saveAbout).
		     The first paragraph reads as the lead: larger and in the text colour. -->
		<div
			class="{RICH_TEXT_CLASS} max-w-[65ch] md:col-span-6 [&>p:first-child]:text-xl [&>p:first-child]:leading-snug [&>p:first-child]:text-foreground md:[&>p:first-child]:text-2xl"
		>
			<!-- eslint-disable-next-line svelte/no-at-html-tags -->
			{@html data.content.aboutHtml}
		</div>
		<!-- Two photos in the grout like a piece of the gallery wall; the offset only on the wide
		     layout, on a phone it read as a broken alignment. -->
		<div class="grid grid-cols-2 gap-1.5 md:col-span-5 md:col-start-8">
			<PhotoTile photo={first} class="aspect-[3/4]" />
			<PhotoTile photo={second} class="aspect-[3/4] md:mt-12" />
		</div>
	</div>

	<!-- How a job goes: a path of three steps. One grout line runs through them and each step is
	     marked by a small blue diamond (the shape of the logo), so the order reads without big
	     step numbers. Down the left edge on a phone, across from 768 px. -->
	<div class="mt-16 border-t border-grout pt-10 md:mt-24 md:pt-14">
		<SectionHeader title={P.process.heading} class="mb-6 md:mb-10" />
		<ol class="steps grid md:grid-cols-3">
			{#each P.process.steps as step (step.title)}
				<li>
					<h3 class="text-lg font-semibold">{step.title}</h3>
					<p class="mt-2 max-w-[40ch] leading-relaxed text-muted-foreground">
						{bindPrepositions(step.text)}
					</p>
				</li>
			{/each}
		</ol>
	</div>
</section>

<style>
	/* Phone: the line runs down the left edge from one diamond to the next. */
	.steps li {
		position: relative;
		padding: 0 0 2rem 2rem;
	}
	.steps li:last-child {
		padding-bottom: 0;
	}
	.steps li::before {
		content: '';
		position: absolute;
		top: 0.75rem;
		bottom: -0.75rem;
		left: 0.3125rem;
		width: 1px;
		background: var(--grout);
	}
	.steps li:last-child::before {
		display: none;
	}
	.steps li::after {
		content: '';
		position: absolute;
		top: 0.45rem;
		left: 0;
		width: 0.6875rem;
		height: 0.6875rem;
		background: var(--brand);
		rotate: 45deg;
	}
	/* From 768 px: one line across the three steps, the diamonds sit on it. */
	@media (min-width: 768px) {
		.steps li,
		.steps li:last-child {
			padding: 2rem 2.5rem 0 0;
		}
		.steps li::before,
		.steps li:last-child::before {
			display: block;
			top: 0.3125rem;
			right: 0;
			bottom: auto;
			left: 0;
			width: auto;
			height: 1px;
		}
		.steps li::after {
			top: 0;
		}
	}
</style>
