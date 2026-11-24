<script lang="ts">
	import type { Photo } from '$lib/content/koncept';
	import PhotoTile from '../PhotoTile.svelte';

	let { photo }: { photo: Photo } = $props();
</script>

<figure>
	<PhotoTile {photo} class="aspect-square rounded-md" />
	<figcaption class="mt-4">
		<span class="block text-base font-medium">{photo.title}</span>
		<span class="mt-1 line-clamp-2 block text-base leading-normal text-muted-foreground"
			>{photo.alt}</span
		>
	</figcaption>
</figure>
