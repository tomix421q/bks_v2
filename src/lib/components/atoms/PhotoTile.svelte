<!--
	Rounded photo filling its box. With `href` the whole tile is a link; with `onopen` a plain click
	opens the lightbox instead and `href` (the largest variant) is what works without JS. `tilt` turns it a few degrees towards the pointer (spec § 4.6 point 5).
-->
<script lang="ts">
	import { UI_TEXT, type Photo } from '$lib/content/site';
	import { cn } from '$lib/utils';
	import { tilt as tiltAttachment } from '$lib/attachments/tilt';

	type Props = {
		photo: Photo;
		href?: string;
		/** Called on a plain click instead of following `href` (the lightbox); `href` is the no-JS fallback. */
		onopen?: () => void;
		eager?: boolean;
		tilt?: boolean;
		class?: string;
	};

	let { photo, href, onopen, eager = false, tilt = false, class: className }: Props = $props();

	function onclick(event: MouseEvent) {
		// Let the browser handle new-tab clicks (ctrl/cmd/shift/middle button).
		if (!onopen || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
		event.preventDefault();
		onopen();
	}

	const tilting = $derived(tilt ? tiltAttachment() : undefined);

	const classes = $derived(
		// The inset hairline sits above the image, so light walls in a photo never melt into the page.
		cn(
			'group relative block overflow-hidden rounded-2xl bg-card shadow-(--photo-shadow) after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:ring-1 after:ring-hairline after:ring-inset',
			className
		)
	);
</script>

{#snippet image()}
	<img
		src={photo.src}
		srcset={photo.srcset}
		sizes={photo.sizes}
		width={photo.width}
		height={photo.height}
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
		{onclick}
		aria-label={onopen ? UI_TEXT.lightbox.open(photo.alt) : undefined}
		{@attach tilting}
		class="{classes} focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
	>
		{@render image()}
	</a>
{:else}
	<div {@attach tilting} class={classes}>{@render image()}</div>
{/if}
