<!-- Square photo with title and one-line description. `compact` hides the caption below `sm`. -->
<script lang="ts">
	import type { Photo } from '$lib/content/site';
	import PhotoTile from './PhotoTile.svelte';

	let {
		photo,
		href,
		onopen,
		compact = false,
		eager = false
	}: {
		photo: Photo;
		href?: string;
		onopen?: () => void;
		compact?: boolean;
		eager?: boolean;
	} = $props();
</script>

<!-- Hovering the card zooms the photo (PhotoTile) and tints the title. A photo without a title has no caption. -->
<figure class="group/card">
	<PhotoTile {photo} {href} {onopen} {eager} tilt class="aspect-square" />
	{#if photo.title}
		<figcaption class="mt-4 {compact ? 'max-sm:hidden' : ''}">
			<span
				class="block text-base font-medium transition-colors duration-200 ease-out group-hover/card:text-primary"
				>{photo.title}</span
			>
			{#if photo.alt !== photo.title}
				<span class="mt-1 line-clamp-2 block text-base leading-normal text-muted-foreground"
					>{photo.alt}</span
				>
			{/if}
		</figcaption>
	{/if}
</figure>
