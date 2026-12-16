<!--
	Home hero (direction Lesk, spec § 4.2): the h1, the lead, the main actions and one dominant main
	photo. On a phone the photo is a framed tile on top (36svh, the title under it), from 900 px it
	sits right of the text.
	"Laying": a 6 × 8 grid of stone-coloured cells over the photo fades away in a diagonal wave from
	the top-left corner and the joints fade (no shine over the photo: it read as a glare). Pure CSS, opacity and
	translate only; the h1 words slide and sharpen, never fade (it is the LCP candidate). Without a photo the hero is text.
	`data-hero` tells the dock when the hero has left the screen.
-->
<script lang="ts">
	import type { Photo } from '$lib/content/site';
	import { ROUTES, UI_TEXT } from '$lib/content/site';
	import Button from '$lib/components/atoms/Button.svelte';
	import SplitHeading from '$lib/components/atoms/SplitHeading.svelte';
	import { bindPrepositions } from '$lib/utils/prepositions';

	let {
		title,
		lead,
		eyebrow,
		photo
	}: {
		title: string;
		lead: string;
		/** Firm name and area above the h1. */ eyebrow?: string;
		photo?: Photo;
	} = $props();

	const COLS = 6;
	const ROWS = 8;
	// Wave index of each cell: column + row, so the diagonal runs from the top-left corner.
	const cells = Array.from({ length: COLS * ROWS }, (_, i) => (i % COLS) + Math.floor(i / COLS));

	// Soft 3D tilt that follows the pointer (mouse devices only, never with reduced motion).
	// The photo turns a few degrees and the image inside shifts the other way for depth.
	let figure = $state<HTMLElement>();
	const MAX_TILT = 3;
	const canTilt = () =>
		matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches;

	function tilt(e: PointerEvent) {
		if (!figure || !canTilt()) return;
		const r = figure.getBoundingClientRect();
		const x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
		const y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
		figure.style.setProperty('--rx', `${(-y * MAX_TILT).toFixed(2)}deg`);
		figure.style.setProperty('--ry', `${(x * MAX_TILT).toFixed(2)}deg`);
		figure.style.setProperty('--px', `${(-x * 14).toFixed(1)}px`);
		figure.style.setProperty('--py', `${(-y * 10).toFixed(1)}px`);
	}
	function settle() {
		for (const p of ['--rx', '--ry', '--px', '--py']) figure?.style.removeProperty(p);
	}
</script>

<!-- Decorative pointer effect only; nothing here depends on it. -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<section data-hero class="hero web-container" onpointermove={tilt} onpointerleave={settle}>
	<div class="copy">
		{#if eyebrow}<p class="eyebrow">{eyebrow}</p>{/if}
		<!-- Same word-by-word blur-in as the page headings; the blue accent spans the last three
		     words so the default slogan highlights "už 25 rokov." -->
		<SplitHeading text={title} accent={3} class="type-display text-hero" />
		<p class="lede">{bindPrepositions(lead)}</p>
		<div class="actions">
			<!-- Phone: the quote tile plus a text link. From 900 px the header bar already carries the
			     quote action, so the gallery becomes the one tile. -->
			<Button variant="tile" size="sm" href={ROUTES.contact} class="phone-only"
				>{UI_TEXT.cta.primaryShort}</Button
			>
			<Button variant="line" href={ROUTES.gallery} class="phone-only">{UI_TEXT.cta.viewWork}</Button
			>
			<Button variant="tile" href={ROUTES.gallery} class="desk-only">{UI_TEXT.cta.viewWork}</Button>
		</div>
	</div>

	{#if photo}
		<figure class="photo" bind:this={figure}>
			<div class="frame">
				<img
					src={photo.src}
					srcset={photo.srcset}
					sizes="(min-width: 900px) 50vw, 100vw"
					alt={photo.alt}
					width={photo.width}
					height={photo.height}
					fetchpriority="high"
					decoding="async"
				/>
				<div class="cells" aria-hidden="true" style:--cols={COLS}>
					{#each cells as d, i (i)}<span style:--d={d}></span>{/each}
				</div>
				<div class="joints" aria-hidden="true" style:--cols={COLS} style:--rows={ROWS}></div>
			</div>
			<figcaption>{photo.title}</figcaption>
		</figure>
	{/if}
</section>

<style>
	.hero {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 1.75rem;
		padding-bottom: clamp(3.5rem, 10vw, 8rem);
	}
	/* On a 320 px screen the longest word of a slogan must still fit on one line. */
	@media (max-width: 359px) {
		.copy :global(h1) {
			font-size: 2.1rem;
			overflow-wrap: anywhere;
		}
	}
	.eyebrow {
		margin-bottom: 1.25rem;
		color: var(--muted-foreground);
		font-size: 0.8125rem;
		font-weight: 600;
		letter-spacing: 0.14em;
		text-transform: uppercase;
	}
	.lede {
		max-width: 34rem;
		margin-top: 1.1rem;
		color: var(--muted-foreground);
		font-size: 1.0625rem;
		line-height: 1.6;
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem 1.75rem;
		margin-top: 1.5rem;
	}
	.photo {
		position: relative;
		order: -1;
		margin: 0;
	}
	/* The photo is set into the wall like a tile: a grout hairline and a soft contact shadow. */
	.frame {
		position: relative;
		height: 36svh;
		overflow: hidden;
		background: var(--surface);
		box-shadow:
			0 0 0 1px var(--grout),
			0 2px 4px oklch(0.3 0.03 250 / 0.08),
			0 28px 48px -28px oklch(0.3 0.04 250 / 0.4);
	}
	.photo img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	@media (min-width: 900px) {
		.actions :global(.phone-only) {
			display: none;
		}
	}
	@media (max-width: 899px) {
		.actions :global(.desk-only) {
			display: none;
		}
		/* The logo above already names the firm; the saved line lifts the actions onto the first screen. */
		.eyebrow {
			display: none;
		}
	}
	@media (prefers-reduced-motion: no-preference) {
		/* Depth: the image is a touch larger, moves with the pointer and drifts slowly on scroll. */
		.photo {
			transform: perspective(1100px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
			transition: transform 0.6s var(--ease-out-expo);
			will-change: transform;
		}
		.photo img {
			scale: 1.08;
			transform: translate(var(--px, 0px), var(--py, 0px));
			transition: transform 0.6s var(--ease-out-expo);
		}
		@supports (animation-timeline: scroll()) {
			.photo img {
				animation: photo-drift linear both;
				animation-timeline: scroll(root);
				animation-range: 0 100vh;
			}
		}
	}
	@keyframes photo-drift {
		from {
			translate: 0 -1.5%;
		}
		to {
			translate: 0 3.5%;
		}
	}
	/* Phone: a quiet line under the tile, like a label on a sample board; the photo stays clean. */
	figcaption {
		margin-top: 0.75rem;
		color: var(--muted-foreground);
		font-size: 0.8125rem;
	}
	/* Below the fixed bar (72 px), so the photo is not hidden behind it. */
	.hero {
		padding-top: 4.5rem;
	}

	@media (min-width: 900px) {
		.hero {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
			align-items: center;
			gap: clamp(2rem, 5vw, 5rem);
			padding-top: clamp(5.5rem, 8vw, 7rem);
		}
		.lede {
			margin-top: 1.75rem;
			font-size: 1.125rem;
		}
		.actions {
			margin-top: 2rem;
		}
		.photo {
			order: 0;
			height: min(calc(100svh - 8.5rem), 62rem);
		}
		.frame {
			height: 100%;
			box-shadow:
				0 0 0 1px var(--grout),
				0 2px 4px oklch(0.3 0.03 250 / 0.08),
				0 36px 60px -32px oklch(0.3 0.04 250 / 0.4);
		}
		/* Desktop: the title sits on the photo; the dark foot keeps it at 4.5:1 even over white (spec § 11). */
		figcaption {
			position: absolute;
			right: 0;
			bottom: 0;
			left: 0;
			margin: 0;
			padding: 2.4rem 1rem 0.9rem;
			background: linear-gradient(to top, oklch(0 0 0 / 0.78), oklch(0 0 0 / 0.6) 55%, transparent);
			color: oklch(1 0 0);
		}
	}

	/* Laying: cells in the stone colour fade away corner to corner, then the joints. */
	.cells {
		position: absolute;
		inset: 0;
		display: grid;
		grid-template-columns: repeat(var(--cols), 1fr);
		pointer-events: none;
	}
	.cells span {
		background: var(--background);
		opacity: 0;
	}
	.joints {
		position: absolute;
		inset: 0;
		pointer-events: none;
		/* The joints stay faintly after the laying: the photo reads as a surface of tiles. */
		opacity: 0.1;
		background-image:
			repeating-linear-gradient(
				to right,
				transparent 0 calc(100% / var(--cols) - 1.5px),
				var(--background) calc(100% / var(--cols) - 1.5px) calc(100% / var(--cols))
			),
			repeating-linear-gradient(
				to bottom,
				transparent 0 calc(100% / var(--rows) - 1.5px),
				var(--background) calc(100% / var(--rows) - 1.5px) calc(100% / var(--rows))
			);
	}
	@media (prefers-reduced-motion: no-preference) {
		.cells span {
			opacity: 1;
			animation: lay 0.32s ease-out both;
			animation-delay: calc(200ms + var(--d) * 70ms);
		}
		.joints {
			animation: joints 1.4s ease-out 0.2s both;
		}
		/* Translate only: the lede and actions never fade; the h1 has its own word animation. */
		.copy > :not(h1) {
			animation: rise 0.9s var(--ease-out-expo) both;
		}
		.lede {
			animation-delay: 0.12s;
		}
		.actions {
			animation-delay: 0.22s;
		}
	}
	@keyframes lay {
		to {
			opacity: 0;
		}
	}
	@keyframes joints {
		0%,
		60% {
			opacity: 0.9;
		}
		to {
			opacity: 0.1;
		}
	}
	@keyframes rise {
		from {
			translate: 0 0.9rem;
		}
	}
</style>
