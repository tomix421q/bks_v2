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
	import Button from '$lib/components/atoms/Button.svelte';
	import GlassPanel from '$lib/components/atoms/GlassPanel.svelte';
	import PhotoTile from '$lib/components/atoms/PhotoTile.svelte';
	import Lightbox from '$lib/components/organism/Lightbox.svelte';

	type Props = {
		photos: Photo[];
		label: string;
		cta?: { href: string; label: string };
		intro: Snippet;
	};

	let { photos, label, cta, intro }: Props = $props();

	// Open photo of the lightbox; the tiles link to the largest variant for visitors without JS.
	let openIndex = $state<number | null>(null);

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

	const shown = $derived(photos.slice(0, SLOTS.length));
	const tiles = $derived(shown.map((photo, index) => ({ photo, index, ...SLOTS[index] })));
	const [first, ...rest] = $derived(tiles);
</script>

<!-- A slot with an overlay sits above its neighbours, so a CTA wider than a narrow photo stays whole. -->
{#snippet tileSlot(t: (typeof tiles)[number], overlay?: Snippet)}
	<div
		data-parallax
		class="absolute aspect-[4/5] {t.slot} {overlay ? 'z-10' : ''}"
		style:--parallax="{t.parallax}px"
	>
		<PhotoTile
			photo={t.photo}
			href={t.photo.src}
			onopen={() => (openIndex = t.index)}
			eager={t.eager}
			tilt
			class="size-full {t.tile}"
		/>
		{@render overlay?.()}
	</div>
{/snippet}

{#snippet caption()}
	<GlassPanel
		as="p"
		strong
		class="absolute top-3 left-3 flex max-w-[calc(100%-1.5rem)] items-center gap-2 rounded-full px-4 py-2 text-sm font-medium motion-safe:animate-fade motion-safe:[animation-delay:700ms] md:top-auto md:bottom-4 md:left-4"
	>
		<span aria-hidden="true" class="size-1.5 shrink-0 rounded-full bg-brand"></span>
		<span class="truncate">{first.photo.title}</span>
	</GlassPanel>
{/snippet}

{#snippet action()}
	{#if cta}
		<!-- On mobile photo 2 is cropped on the right, so the CTA is anchored to its visible right edge. -->
		<div
			class="absolute right-[calc(6.25%+0.75rem)] bottom-3 motion-safe:animate-fade motion-safe:[animation-delay:800ms] md:right-auto md:bottom-4 md:left-4"
		>
			<Button href={cta.href} variant="glass" size="sm" class="glass-strong">{cta.label}</Button>
		</div>
	{/if}
{/snippet}

<div class="relative isolate overflow-x-clip">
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

<Lightbox photos={shown} bind:index={openIndex} />
