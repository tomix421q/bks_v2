<!--
	Home hero (spec § 4.6, ticket 18): the intro, a soft brand glow and a collage of 4 photos.
	On desktop the first photo is anchored to the top of the heading, so it sits beside it whatever
	the heading length; the other photos follow below the intro. On md+ photos never touch and the
	gaps between them stay even (3–4 % of the width), so the collage reads as one group; the
	viewport edge crops photos on the right side only.
	Photo 1 carries a glass caption, photo 2 the glass CTA. All photos tilt towards the pointer.
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { Photo } from '$lib/content/site';
	import GlassPanel from '$lib/components/atoms/GlassPanel.svelte';
	import PhotoTile from '$lib/components/atoms/PhotoTile.svelte';

	type Props = {
		photos: Photo[];
		label: string;
		href?: string;
		cta?: { href: string; label: string };
		intro: Snippet;
	};

	let { photos, label, href, cta, intro }: Props = $props();

	/*
	 * Slot geometry as % of the width (mobile / md+). Tops are in vw so the layout scales.
	 * Slot 0 is absolute to the whole hero on md+ (its parent `.lower` is static there).
	 * `parallax` is how far the photo moves up over the first screen of scrolling (max spread 70 px).
	 * Entrance: eager photos (LCP candidates) only slide, the lazy ones also fade in.
	 */
	const SLOTS = [
		{
			slot: 'left-[4%] top-0 w-[52%] md:left-[64%] md:top-intro md:w-[28%]',
			tile: 'motion-safe:animate-rise motion-safe:[animation-delay:150ms]',
			eager: true,
			parallax: 30
		},
		{
			slot: 'left-[40%] top-[40vw] w-[64%] md:left-[9%] md:top-0 md:w-[30%]',
			tile: 'motion-safe:animate-rise motion-safe:[animation-delay:250ms]',
			eager: true,
			parallax: 0
		},
		{
			slot: 'left-[4%] top-[72vw] w-[34%] md:left-[42%] md:top-[12vw] md:w-[22%]',
			tile: 'motion-safe:animate-rise-fade motion-safe:[animation-delay:350ms]',
			eager: false,
			parallax: 70
		},
		{
			slot: 'left-[26%] top-[124vw] w-[48%] md:left-[68%] md:top-[8vw] md:w-[36%]',
			tile: 'motion-safe:animate-rise-fade motion-safe:[animation-delay:450ms]',
			eager: false,
			parallax: 45
		}
	];

	const tiles = $derived(photos.slice(0, SLOTS.length).map((photo, i) => ({ photo, ...SLOTS[i] })));
	const [first, ...rest] = $derived(tiles);
</script>

<!-- A slot with an overlay sits above its neighbours, so a CTA wider than a narrow photo stays whole. -->
{#snippet tileSlot(t: (typeof tiles)[number], overlay?: Snippet)}
	<div
		data-parallax
		class="absolute aspect-[4/5] {t.slot} {overlay ? 'z-10' : ''}"
		style:--parallax="{t.parallax}px"
	>
		<PhotoTile photo={t.photo} {href} eager={t.eager} tilt class="size-full {t.tile}" />
		{@render overlay?.()}
	</div>
{/snippet}

{#snippet caption()}
	<GlassPanel
		as="p"
		class="absolute top-3 left-3 max-w-[calc(100%-1.5rem)] truncate rounded-full px-4 py-2 text-sm motion-safe:animate-fade motion-safe:[animation-delay:500ms] md:top-auto md:bottom-4 md:left-4"
	>
		{first.photo.title}
	</GlassPanel>
{/snippet}

{#snippet action()}
	{#if cta}
		<!-- On mobile photo 2 is cropped on the right, so the CTA is anchored to its visible right edge. -->
		<GlassPanel
			as="a"
			href={cta.href}
			class="absolute right-[calc(6.25%+0.75rem)] bottom-3 inline-flex min-h-11 items-center rounded-full px-4 text-sm font-medium whitespace-nowrap focus-ring transition-colors duration-200 ease-out hover:bg-card/90 motion-safe:animate-fade motion-safe:[animation-delay:600ms] sm:px-5 sm:text-base md:right-auto md:bottom-4 md:left-4"
		>
			{cta.label}
		</GlassPanel>
	{/if}
{/snippet}

<div class="relative isolate overflow-x-clip">
	<!-- Brand glow behind the heading and the collage; static, painted under all content. -->
	<div
		aria-hidden="true"
		class="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[min(1100px,200vw)] bg-[radial-gradient(ellipse_70%_55%_at_65%_35%,color-mix(in_oklch,var(--brand)_10%,transparent),transparent_70%)]"
	></div>

	<!--
		On md+ photo 1 starts at 64 % of the width, so the intro text must end at 60 %. The right
		padding is the distance from the page-container's right edge (max 1296 px) to 60vw.
	-->
	<div class="md:[&>header]:pr-[min(40vw,calc(648px-10vw))]">
		{@render intro()}
	</div>

	<section aria-label={label} class="lower relative mt-12 h-[184vw] md:static md:mt-12 md:h-[53vw]">
		{#if first}{@render tileSlot(first, caption)}{/if}
		<div class="md:relative md:h-full">
			{#each rest as t, i (t.photo.src)}
				{@render tileSlot(t, i === 0 ? action : undefined)}
			{/each}
		</div>
	</section>
</div>
