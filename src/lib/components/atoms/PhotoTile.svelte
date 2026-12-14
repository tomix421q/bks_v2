<!--
	Sharp photo tile of the Lesk wall (spec § 4.3): 2 px corners, no frame and no shadow, filling its
	box. With `href` the whole tile is a link; with `onopen` a plain click opens the lightbox instead
	and `href` (the largest variant) is what works without JS. `caption` adds the title over the
	photo (shown on hover with a mouse, always on touch); a light glides over the photo on hover, and
	on touch when the tile passes the middle of the screen.
	`transitionName` gives the photo the shared name of the lightbox transition (one tile at a time).
-->
<script lang="ts">
	import { UI_TEXT, type Photo } from '$lib/content/site';
	import { cn } from '$lib/utils';

	type Props = {
		photo: Photo;
		href?: string;
		/** Called on a plain click instead of following `href` (the lightbox); `href` is the no-JS fallback. */
		onopen?: () => void;
		eager?: boolean;
		/** Overrides the photo's own `sizes` (a big tile of the wall is wider than a small one). */
		sizes?: string;
		caption?: boolean;
		transitionName?: boolean;
		/** The tile element, for the lightbox to scroll to and focus. */
		el?: HTMLElement;
		class?: string;
	};

	let {
		photo,
		href,
		onopen,
		eager = false,
		sizes,
		caption = false,
		transitionName = false,
		el = $bindable(),
		class: className
	}: Props = $props();

	function onclick(event: MouseEvent) {
		// Let the browser handle new-tab clicks (ctrl/cmd/shift/middle button).
		if (!onopen || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
		event.preventDefault();
		onopen();
	}
</script>

{#snippet content()}
	<img
		src={photo.src}
		srcset={photo.srcset}
		sizes={sizes ?? photo.sizes}
		width={photo.width}
		height={photo.height}
		alt={photo.alt}
		loading={eager ? 'eager' : 'lazy'}
		fetchpriority={eager ? 'high' : undefined}
		decoding="async"
		style:view-transition-name={transitionName ? 'lesk-photo' : undefined}
	/>
	{#if caption && photo.title}
		<span class="tag">{photo.title}</span>
	{/if}
{/snippet}

{#if href}
	<a
		bind:this={el}
		{href}
		{onclick}
		aria-label={onopen ? UI_TEXT.lightbox.open(photo.alt) : undefined}
		class={cn('tile link', className)}
	>
		{@render content()}
	</a>
{:else}
	<div bind:this={el} class={cn('tile', className)}>{@render content()}</div>
{/if}

<style>
	.tile {
		position: relative;
		display: block;
		overflow: hidden;
		border-radius: 2px;
		background: var(--surface);
	}
	.link {
		cursor: zoom-in;
	}
	.link:focus-visible {
		outline: 2px solid var(--primary);
		outline-offset: -2px;
	}
	img {
		position: absolute;
		inset: 0;
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	/* The light: a diagonal band that crosses the photo; parked off to the left until it is used. */
	.link::after {
		content: '';
		position: absolute;
		inset: 0;
		background: linear-gradient(110deg, transparent 38%, oklch(1 0 0 / 0.35) 50%, transparent 62%);
		translate: -120% 0;
		pointer-events: none;
	}
	.tag {
		position: absolute;
		right: 0;
		bottom: 0;
		left: 0;
		overflow: hidden;
		/* The dark foot keeps the white title at 4.5:1 even over a pure white photo (spec § 11). */
		padding: 1.6rem 0.9rem 0.8rem;
		background: linear-gradient(to top, oklch(0 0 0 / 0.78), oklch(0 0 0 / 0.6) 55%, transparent);
		color: oklch(1 0 0);
		font-size: 0.8125rem;
		font-weight: 600;
		text-align: left;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	/* Mouse: the caption slides up on hover or focus. */
	@media (hover: hover) {
		.tag {
			opacity: 0;
		}
		.link:hover .tag,
		.link:focus-visible .tag {
			opacity: 1;
		}
	}
	@media (hover: hover) and (prefers-reduced-motion: no-preference) {
		.link {
			transition: scale 0.9s var(--ease-out-expo);
		}
		.link:hover {
			scale: 1.03;
		}
		.link:hover::after {
			translate: 120% 0;
			transition: translate 0.9s var(--ease-out-expo);
		}
		.tag {
			translate: 0 0.5rem;
			transition:
				opacity 0.35s var(--ease-out-expo),
				translate 0.45s var(--ease-out-expo);
		}
		.link:hover .tag,
		.link:focus-visible .tag {
			translate: 0 0;
		}
	}
	/* Touch: the caption stays; the light crosses each photo as it passes the middle of the screen. */
	@media (hover: none) and (prefers-reduced-motion: no-preference) {
		@supports (animation-timeline: view()) {
			.link::after {
				animation: pass linear both;
				animation-timeline: view();
				animation-range: cover 30% cover 70%;
			}
		}
	}
	@keyframes pass {
		from {
			translate: -120% 0;
		}
		to {
			translate: 120% 0;
		}
	}
</style>
