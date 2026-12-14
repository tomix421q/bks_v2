<!--
	The photo wall (spec § 4.3): sharp 3:4 tiles with a 6 px joint, 2 columns on a phone and 4 from
	900 px. Big tiles (the first photo and then every `bigEvery`-th) are 2 × 2, or the full width of
	a row on a phone. Every tile has its own grid cell (see `buildWall`), so the wall has no hole;
	`tail` adds the contact tile, which takes the cells the photos leave empty in the last row.
	The first tiles are laid corner to corner while they scroll in, in pure CSS (`view()` timeline);
	without support or with reduced motion the wall is static. A click opens the lightbox, and
	without JS a tile is a link to the largest variant of its photo.
-->
<script lang="ts">
	import type { Photo } from '$lib/content/site';
	import { GALLERY_TEXT } from '$lib/content/site';
	import { buildWall, WALL_COLS, type Cell } from '$lib/utils/wall';
	import PhotoTile from '$lib/components/atoms/PhotoTile.svelte';
	import WorkCard from '$lib/components/atoms/WorkCard.svelte';
	import Lightbox from '$lib/components/organism/Lightbox.svelte';

	/**
	 * `eagerCount`: how many of the first photos load at once (the rest is lazy).
	 * `bigEvery`: besides the first photo, every n-th photo is big (the gallery); without it only the first is.
	 * `tail`: adds the contact tile after the last photo.
	 */
	let {
		photos,
		eagerCount = 0,
		bigEvery,
		tail = false
	}: { photos: Photo[]; eagerCount?: number; bigEvery?: number; tail?: boolean } = $props();

	/** Only the first tiles are revealed (about three screens): the timelines of a long wall cost scroll time. */
	const REVEAL_LIMIT = 16;

	const wall = $derived(buildWall(photos.length, bigEvery, tail));

	let openIndex = $state<number | null>(null);
	let named = $state<number | null>(null);
	let tiles = $state<(HTMLElement | undefined)[]>([]);
	let lightbox = $state<ReturnType<typeof Lightbox>>();

	// CSS `grid-area`: row start / column start / row span / column span.
	const area = (c: Cell) => `${c.row + 1} / ${c.col + 1} / span ${c.rowSpan} / span ${c.colSpan}`;

	/** A tile alone in its row has no neighbour to give it a height, so it gets a ratio. */
	const wholeRow = (c: Cell, cols: number) => (c.colSpan === cols ? `${cols * 3} / 4` : 'auto');
</script>

<ul class="wall">
	{#each photos as photo, i (photo.src)}
		{@const big = wall.big[i]}
		<li
			class:big
			class:reveal={i < REVEAL_LIMIT}
			style:--m={area(wall.mobile.items[i])}
			style:--d={area(wall.desktop.items[i])}
			style:--mc={wall.mobile.items[i].col}
			style:--dc={wall.desktop.items[i].col}
		>
			<PhotoTile
				bind:el={tiles[i]}
				{photo}
				href={photo.src}
				onopen={() => lightbox?.open(i)}
				eager={i < eagerCount}
				sizes={big ? GALLERY_TEXT.sizesBig : GALLERY_TEXT.sizes}
				transitionName={named === i}
				caption
				class="size-full"
			/>
		</li>
	{/each}
	{#if wall.mobile.tail && wall.desktop.tail}
		<li
			class="tail"
			style:--m={area(wall.mobile.tail)}
			style:--d={area(wall.desktop.tail)}
			style:--ar-m={wholeRow(wall.mobile.tail, WALL_COLS.mobile)}
			style:--ar-d={wholeRow(wall.desktop.tail, WALL_COLS.desktop)}
		>
			<WorkCard />
		</li>
	{/if}
</ul>

<Lightbox bind:this={lightbox} {photos} bind:index={openIndex} bind:named {tiles} />

<style>
	.wall {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 6px;
		margin: 0 calc(var(--pad) * -1);
		padding: 0;
		list-style: none;
	}
	.wall > li {
		grid-area: var(--m);
		aspect-ratio: var(--ar-m, 3 / 4);
		overflow: hidden;
		border-radius: 2px;
		background: var(--surface);
		--c: var(--mc, 0);
	}
	.wall > li.big {
		--ar-m: 4 / 3;
	}
	@media (min-width: 900px) {
		.wall {
			grid-template-columns: repeat(4, minmax(0, 1fr));
			margin-inline: 0;
		}
		.wall > li {
			grid-area: var(--d);
			aspect-ratio: var(--ar-d, 3 / 4);
			--c: var(--dc, 0);
		}
		.wall > li.big {
			--ar-d: auto;
		}
	}

	/*
	 * Laid from the corner: the tile is drawn in from its top-left corner as it enters the screen,
	 * each column a little later (8 % per column), and the photo settles from a closer crop.
	 */
	@media (prefers-reduced-motion: no-preference) {
		@supports (animation-timeline: view()) {
			.wall > li.reveal {
				animation: lay linear both;
				animation-timeline: view();
				animation-range: entry calc(var(--c) * 8%) entry calc(70% + var(--c) * 8%);
			}
			.wall > li.reveal :global(img) {
				animation: settle linear both;
				animation-timeline: view();
				animation-range: entry 0% cover 45%;
			}
		}
	}
	@keyframes lay {
		from {
			clip-path: inset(0 100% 100% 0);
		}
		to {
			clip-path: inset(0 0 0 0);
		}
	}
	@keyframes settle {
		from {
			scale: 1.18;
		}
		to {
			scale: 1;
		}
	}
</style>
