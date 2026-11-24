<!--
	Photo grid: 3 columns on desktop, 2 from `sm`. On mobile the visitor switches between
	1 column with captions (default, also without JS) and 2 columns without captions.
-->
<script lang="ts">
	import { onMount } from 'svelte';
	import Grid2x2 from '@lucide/svelte/icons/grid-2x2';
	import Square from '@lucide/svelte/icons/square';
	import type { Photo } from '$lib/content/site';
	import { UI_TEXT } from '$lib/content/site';
	import WorkCard from '$lib/components/atoms/WorkCard.svelte';

	let { photos, href }: { photos: Photo[]; href?: string } = $props();

	let compact = $state(false);
	// The toggle only works with JS, so it is rendered after hydration.
	let interactive = $state(false);
	onMount(() => (interactive = true));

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
				onclick={() => (compact = o.compact)}
				class="inline-flex size-11 items-center justify-center rounded-full text-muted-foreground focus-ring transition-colors duration-200 ease-out aria-pressed:bg-card aria-pressed:text-foreground"
			>
				<o.Icon class="size-5" aria-hidden="true" />
			</button>
		{/each}
	</div>
{/if}

<ul
	class="grid sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12 md:grid-cols-3 {compact
		? 'grid-cols-2 gap-4'
		: 'grid-cols-1 gap-y-12'}"
>
	{#each photos as photo (photo.src)}
		<li><WorkCard {photo} {href} {compact} /></li>
	{/each}
</ul>
