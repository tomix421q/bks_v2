<!-- Rounded photo filling its box. With `href` the whole tile is a link (the lightbox replaces it in ticket 09). -->
<script lang="ts">
	import type { Photo } from '$lib/content/site';
	import { cn } from '$lib/utils';

	type Props = { photo: Photo; href?: string; eager?: boolean; class?: string };

	let { photo, href, eager = false, class: className }: Props = $props();

	const classes = $derived(
		// The inset hairline sits above the image, so light walls in a photo never melt into the page.
		cn(
			'group relative block overflow-hidden rounded-md bg-card shadow-(--photo-shadow) after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:ring-1 after:ring-hairline after:ring-inset',
			className
		)
	);
</script>

{#snippet image()}
	<img
		src={photo.src}
		alt={photo.alt}
		loading={eager ? 'eager' : 'lazy'}
		fetchpriority={eager ? 'high' : undefined}
		decoding="async"
		class="absolute inset-0 size-full object-cover transition-transform duration-[450ms] ease-(--ease-out-expo) motion-safe:group-hover:scale-[1.03] motion-safe:group-focus-visible:scale-[1.03]"
	/>
{/snippet}

{#if href}
	<a
		{href}
		class="{classes} focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
	>
		{@render image()}
	</a>
{:else}
	<div class={classes}>{@render image()}</div>
{/if}
