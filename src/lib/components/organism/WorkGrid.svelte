<!--
	Photo grid: 3 columns on desktop, 2 from `sm`. On mobile the visitor switches between
	1 column with captions (default, also without JS) and 2 columns without captions.
-->
<script lang="ts">
	import { onMount, tick, type Snippet } from 'svelte';
	import { prefersReducedMotion } from 'svelte/motion';
	import Grid2x2 from '@lucide/svelte/icons/grid-2x2';
	import Square from '@lucide/svelte/icons/square';
	import type { Photo } from '$lib/content/site';
	import { UI_TEXT } from '$lib/content/site';
	import { reveal } from '$lib/attachments/reveal';
	import WorkCard from '$lib/components/atoms/WorkCard.svelte';
	import Lightbox from '$lib/components/organism/Lightbox.svelte';

	/**
	 * `eagerCount`: how many of the first photos load at once (the rest is lazy).
	 * `tail`: a card after the last photo. It fills the empty cells of the last row (2 columns
	 * from `sm`, 3 from `md`) and is hidden where that row is already full.
	 */
	let {
		photos,
		eagerCount = 0,
		tail
	}: { photos: Photo[]; eagerCount?: number; tail?: Snippet } = $props();

	const tailClass = $derived(
		[
			photos.length % 2 ? 'sm:block' : 'sm:hidden',
			photos.length % 3 ? 'md:block' : 'md:hidden',
			photos.length % 3 === 1 ? 'md:col-span-2' : ''
		].join(' ')
	);

	// Open photo of the lightbox; the tiles link to the largest variant for visitors without JS.
	let openIndex = $state<number | null>(null);

	let compact = $state(false);
	// The toggle only works with JS, so it is rendered after hydration.
	let interactive = $state(false);
	onMount(() => (interactive = true));

	let list = $state<HTMLUListElement>();

	/*
	 * Switches the column count and glides every card from its old box to the new one (FLIP).
	 * `animate:flip` only runs when a keyed list reorders, not when the grid's CSS changes,
	 * so the cards are measured and animated here. Only `transform` is used, which the
	 * `reveal` attachment (it uses `translate`) does not touch.
	 */
	async function setCompact(value: boolean) {
		if (value === compact) return;
		const items = list ? (Array.from(list.children) as HTMLElement[]) : [];
		const before = items.map((el) => el.getBoundingClientRect());
		compact = value;
		if (prefersReducedMotion.current) return;
		await tick();
		items.forEach((el, i) => {
			const from = before[i];
			const to = el.getBoundingClientRect();
			const dx = from.left - to.left;
			const dy = from.top - to.top;
			const scale = from.width / to.width;
			if (!dx && !dy && scale === 1) return;
			el.animate(
				[
					{ transformOrigin: 'top left', transform: `translate(${dx}px, ${dy}px) scale(${scale})` },
					{ transformOrigin: 'top left', transform: 'none' }
				],
				{ duration: 450, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' } // --ease-out-expo
			);
		});
	}

	const OPTIONS = [
		{ compact: false, label: UI_TEXT.workGrid.oneColumn, Icon: Square },
		{ compact: true, label: UI_TEXT.workGrid.twoColumns, Icon: Grid2x2 }
	];
</script>

{#if interactive}
	<div
		role="group"
		aria-label={UI_TEXT.workGrid.label}
		class="mb-6 flex justify-end gap-1 sm:hidden"
	>
		{#each OPTIONS as o (o.label)}
			<button
				type="button"
				aria-pressed={compact === o.compact}
				aria-label={o.label}
				title={o.label}
				onclick={() => setCompact(o.compact)}
				class="inline-flex size-11 items-center justify-center rounded-full text-muted-foreground focus-ring transition-colors duration-200 ease-out aria-pressed:bg-card aria-pressed:text-foreground"
			>
				<o.Icon class="size-5" aria-hidden="true" />
			</button>
		{/each}
	</div>
{/if}

<ul
	bind:this={list}
	class="grid sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12 md:grid-cols-3 {compact
		? 'grid-cols-2 gap-4'
		: 'grid-cols-1 gap-y-12'}"
>
	{#each photos as photo, i (photo.src)}
		<!-- Stagger by column so each row comes in left to right. -->
		<li {@attach reveal((i % 3) * 80)}>
			<WorkCard
				{photo}
				href={photo.src}
				onopen={() => (openIndex = i)}
				{compact}
				eager={i < eagerCount}
			/>
		</li>
	{/each}
	{#if tail}
		<li {@attach reveal((photos.length % 3) * 80)} class="flex {tailClass}">
			{@render tail()}
		</li>
	{/if}
</ul>

<Lightbox {photos} bind:index={openIndex} />
