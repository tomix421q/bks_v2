<!-- Square photo with title and one-line description. `compact` hides the caption below `sm`. -->
<script lang="ts">
	import type { Photo } from '$lib/content/site';
	import PhotoTile from './PhotoTile.svelte';

	let {
		photo,
		href,
		compact = false
	}: { photo: Photo; href?: string; compact?: boolean } = $props();
</script>

<figure>
	<PhotoTile {photo} {href} class="aspect-square" />
	<figcaption class="mt-4 {compact ? 'max-sm:hidden' : ''}">
		<span class="block text-base font-medium">{photo.title}</span>
		<span class="mt-1 line-clamp-2 block text-base leading-normal text-muted-foreground"
			>{photo.alt}</span
		>
	</figcaption>
</figure>
