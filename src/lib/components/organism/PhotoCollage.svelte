<!-- Hero collage: 4 offset photos bleeding off the viewport edges, with the primary CTA on top. -->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { Photo } from '$lib/content/site';
	import PhotoTile from '$lib/components/atoms/PhotoTile.svelte';

	type Props = { photos: Photo[]; label: string; href?: string; action?: Snippet };

	let { photos, label, href, action }: Props = $props();

	// Tile positions as % of the collage box (mobile / desktop), after concept D.
	const SLOTS = [
		{ cls: 'left-[5%] top-[0%] w-[50%] md:left-[-3%] md:top-[22%] md:w-[23%]', eager: true },
		{ cls: 'left-[62%] top-[14%] w-[45%] md:left-[30%] md:top-[6%] md:w-[29%]', eager: true },
		{ cls: 'left-[-8%] top-[44%] w-[38%] md:left-[75%] md:top-[-34%] md:w-[26%]', eager: false },
		{ cls: 'left-[52%] top-[56%] w-[50%] md:left-[65%] md:top-[18%] md:w-[29%]', eager: false }
	];

	const tiles = $derived(
		photos.slice(0, SLOTS.length).map((photo, i) => ({ photo, ...SLOTS[i] }))
	);
</script>

<section aria-label={label} class="relative mt-12 h-[160vw] overflow-x-clip md:mt-0 md:h-[680px]">
	{#each tiles as tile (tile.photo.src)}
		<PhotoTile
			photo={tile.photo}
			{href}
			eager={tile.eager}
			class="absolute! aspect-[4/5] {tile.cls}"
		/>
	{/each}
	{#if action}
		<div
			class="absolute bottom-0 left-1/2 -translate-x-1/2 md:right-[8%] md:bottom-[10%] md:left-auto md:translate-x-0"
		>
			{@render action()}
		</div>
	{/if}
</section>
