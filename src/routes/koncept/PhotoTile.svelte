<script lang="ts">
	import type { Photo } from '$lib/content/koncept';
	import { cn } from '$lib/utils';

	let {
		photo,
		class: className,
		eager = false,
		position = 'center'
	}: { photo: Photo; class?: string; eager?: boolean; position?: string } = $props();
</script>

<!-- Will open the lightbox; in the static concept it links to the gallery. -->
<a
	href="/koncept/d/galeria"
	class={cn(
		'group relative block overflow-hidden bg-card focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary',
		className
	)}
>
	<img
		src={photo.src}
		alt={photo.alt}
		loading={eager ? 'eager' : 'lazy'}
		class="absolute inset-0 size-full object-cover transition-transform duration-200 ease-out motion-safe:group-hover:scale-[1.03]"
		style="object-position: {position}"
	/>
</a>
