<!--
	Full-screen photo viewer over a list of photos (spec § 4.4). `index` is the open photo, `null`
	means closed. Built on a native modal <dialog>, which gives the focus trap and Esc; the focus goes
	back to the tile of the photo that is open when it closes.

	The opener calls `open(i)`. With View Transitions the photo of the tile flies into the viewer and
	back on close: only one element carries the name `lesk-photo` at a time (the tile `named` here, or
	the photo in the dialog). Without them, or with reduced motion, it opens without animation, and
	setting `index` directly opens it without animation too. ← → and a swipe page through the list,
	a swipe down closes.
-->
<script lang="ts">
	import { flushSync, tick } from 'svelte';
	import { prefersReducedMotion } from 'svelte/motion';
	import ChevronLeft from '@lucide/svelte/icons/chevron-left';
	import ChevronRight from '@lucide/svelte/icons/chevron-right';
	import X from '@lucide/svelte/icons/x';
	import type { Photo } from '$lib/content/site';
	import { UI_TEXT } from '$lib/content/site';
	import { step, swipeAction, type Direction } from '$lib/utils/lightbox';

	let {
		photos,
		index = $bindable(null),
		named = $bindable(null),
		tiles = []
	}: {
		photos: Photo[];
		index?: number | null;
		/** The tile (by index) that carries the shared transition name while the photo flies. */
		named?: number | null;
		/** The tiles of the photos, to scroll to and focus when the viewer closes. */
		tiles?: (HTMLElement | undefined)[];
	} = $props();

	const T = UI_TEXT.lightbox;

	let dialog = $state<HTMLDialogElement>();
	const photo = $derived(index === null ? undefined : photos[index]);
	// Aspect ratio from the DB sizes the photo, so the morph lands on the photo, not on an empty box.
	const ratio = $derived(photo?.width && photo.height ? photo.width / photo.height : 3 / 4);
	// Paging fades the next photo in; the first one must not, or the morph would land on nothing.
	let paged = $state(false);

	// The photo list is the source of truth: the dialog follows `index`, and Esc / backdrop clicks write back.
	$effect(() => {
		if (!dialog) return;
		if (photo && !dialog.open) {
			dialog.showModal();
			dialog.querySelector<HTMLElement>('[data-initial-focus]')?.focus();
		} else if (!photo && dialog.open) dialog.close();
	});

	// Preload the neighbours with the same variant the viewer would pick, so paging never waits.
	$effect(() => {
		if (index === null) return;
		for (const n of [index + 1, index - 1]) {
			const next = photos[n];
			if (!next) continue;
			const image = new Image();
			image.sizes = '100vw';
			if (next.srcset) image.srcset = next.srcset;
			image.src = next.src;
		}
	});

	const canAnimate = () => 'startViewTransition' in document && !prefersReducedMotion.current;

	/** Runs `update` inside a view transition that morphs only the photo, not the page. */
	function transition(update: () => Promise<void>) {
		if (!canAnimate()) {
			void update();
			return null;
		}
		const root = document.documentElement;
		root.classList.add('vt-photo');
		const vt = document.startViewTransition(update);
		void vt.finished.finally(() => root.classList.remove('vt-photo'));
		return vt;
	}

	/** Opens photo `i`, flying it in from its tile. */
	export function open(i: number) {
		if (index !== null || !photos[i]) return;
		paged = false;
		if (canAnimate()) flushSync(() => (named = i));
		transition(async () => {
			named = null;
			index = i;
			await tick();
		});
	}

	/** Closes the viewer, flying the open photo back to its tile (which may be another one now). */
	export function close() {
		if (index === null) return;
		const i = index;
		// After paging the tile may be off screen: bring it in so the photo lands on it.
		tiles[i]?.scrollIntoView({ block: 'nearest' });
		const vt = transition(async () => {
			index = null;
			named = i;
			await tick();
			tiles[i]?.focus({ preventScroll: true });
		});
		if (vt) void vt.finished.finally(() => (named = null));
		else named = null;
	}

	async function go(direction: Direction) {
		if (index === null) return;
		const next = step(index, photos.length, direction);
		if (next === index) return;
		paged = true;
		index = next;
		// An arrow disabled at either end drops its focus; keep it inside the dialog so ← → still work.
		await tick();
		if (dialog && !dialog.contains(document.activeElement)) {
			dialog.querySelector<HTMLElement>('button')?.focus();
		}
	}

	function onkeydown(event: KeyboardEvent) {
		if (event.key === 'ArrowLeft') go('prev');
		else if (event.key === 'ArrowRight') go('next');
		else return;
		event.preventDefault();
	}

	let touchStart: { x: number; y: number } | null = null;

	function ontouchstart(event: TouchEvent) {
		const t = event.changedTouches[0];
		touchStart = { x: t.clientX, y: t.clientY };
	}

	function ontouchend(event: TouchEvent) {
		if (!touchStart) return;
		const t = event.changedTouches[0];
		const action = swipeAction(t.clientX - touchStart.x, t.clientY - touchStart.y);
		touchStart = null;
		if (action === 'close') close();
		else if (action) go(action);
	}

	// A click beside the photo and the controls (the dialog itself or its scrim) closes the viewer.
	function onclick(event: MouseEvent) {
		const target = event.target as HTMLElement;
		if (target === dialog || target.classList.contains('scrim')) close();
	}

	// Esc: the native close would skip the transition and the focus return.
	function oncancel(event: Event) {
		event.preventDefault();
		close();
	}
</script>

<dialog
	bind:this={dialog}
	class="viewer"
	aria-label={T.label}
	onclose={() => (index = null)}
	{oncancel}
	{onkeydown}
	{onclick}
	{ontouchstart}
	{ontouchend}
>
	{#if photo && index !== null}
		<div class="scrim" aria-hidden="true"></div>

		<!-- Re-created per photo so paging fades the next one in (motion-safe only). -->
		{#key photo.src}
			<img
				src={photo.src}
				srcset={photo.srcset}
				sizes="100vw"
				width={photo.width}
				height={photo.height}
				alt={photo.alt}
				class:paged
				style:--ratio={ratio}
				style:view-transition-name={named === null ? 'lesk-photo' : undefined}
			/>
		{/key}

		<div class="meta">
			<p>
				<span class="count">{T.position(index + 1, photos.length)}</span>
				<!-- Only the owner's caption; the generic fallback stays in `alt` for screen readers. -->
				{#if photo.title}<span class="title">{photo.title}</span>{/if}
			</p>
			<span class="nav">
				<button
					type="button"
					aria-label={T.previous}
					title={T.previous}
					disabled={index === 0}
					onclick={() => go('prev')}
				>
					<ChevronLeft aria-hidden="true" />
				</button>
				<button
					type="button"
					aria-label={T.next}
					title={T.next}
					disabled={index === photos.length - 1}
					onclick={() => go('next')}
				>
					<ChevronRight aria-hidden="true" />
				</button>
				<button
					type="button"
					aria-label={T.close}
					title={T.close}
					onclick={close}
					data-initial-focus
				>
					<X aria-hidden="true" />
				</button>
			</span>
		</div>
	{/if}
</dialog>

<style>
	.viewer {
		margin: 0;
		padding: 0;
		width: 100vw;
		height: 100dvh;
		max-width: none;
		max-height: none;
		border: 0;
		background: transparent;
		color: var(--foreground);
		overflow: hidden;
	}
	.viewer[open] {
		display: grid;
		place-items: center;
		padding: 4.5rem 0 7.5rem;
	}
	.viewer::backdrop {
		background: transparent;
	}
	/* Stone at 96 %: the page behind stays a hint. */
	.scrim {
		position: absolute;
		inset: 0;
		background: color-mix(in oklab, var(--background) 96%, transparent);
		cursor: zoom-out;
		view-transition-name: lesk-scrim;
	}
	img {
		position: relative;
		width: min(100%, calc((100dvh - 12rem) * var(--ratio)));
		height: auto;
		border-radius: 2px;
	}
	.meta {
		position: absolute;
		right: var(--pad, 1.25rem);
		bottom: calc(1rem + env(safe-area-inset-bottom));
		left: var(--pad, 1.25rem);
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		font-size: 0.875rem;
		view-transition-name: lesk-meta;
	}
	.meta p {
		margin: 0;
		min-width: 0;
		line-height: 1.4;
	}
	.count {
		display: block;
		color: var(--muted-foreground);
		font-variant-numeric: tabular-nums;
	}
	.title {
		display: -webkit-box;
		overflow: hidden;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 2;
		line-clamp: 2;
	}
	.nav {
		display: flex;
		flex: none;
		gap: 0.25rem;
	}
	/* Round 44 px buttons: milky fill and a grout edge, the only glass besides the header. */
	.nav button {
		display: grid;
		place-items: center;
		width: 2.75rem;
		height: 2.75rem;
		border: 1px solid var(--grout);
		border-radius: 999px;
		background: oklch(1 0 0 / 0.55);
		color: var(--foreground);
		cursor: pointer;
	}
	.nav button:disabled {
		opacity: 0.35;
		cursor: default;
	}
	.nav button:focus-visible {
		outline: 2px solid var(--primary);
		outline-offset: 2px;
	}
	.nav :global(svg) {
		width: 1.1rem;
		height: 1.1rem;
	}
	@media (min-width: 900px) {
		.viewer[open] {
			padding: 2rem 2rem 6.5rem;
		}
		img {
			width: min(100%, calc((100dvh - 8.5rem) * var(--ratio)));
		}
		.meta {
			right: auto;
			left: 50%;
			translate: -50% 0;
			width: min(40rem, calc(100vw - 4rem));
		}
	}
	@media (prefers-reduced-motion: no-preference) {
		img.paged {
			animation: next-photo 0.25s ease-out both;
		}
	}
	@keyframes next-photo {
		from {
			opacity: 0;
		}
	}

	/* Photo transition: only the photo morphs, the page itself does not crossfade. */
	:global(html.vt-photo::view-transition-old(root)),
	:global(html.vt-photo::view-transition-new(root)) {
		animation: none;
	}
	:global(::view-transition-group(lesk-photo)) {
		animation-duration: 0.55s;
		animation-timing-function: cubic-bezier(0.32, 0.72, 0, 1);
	}
	:global(::view-transition-old(lesk-photo)),
	:global(::view-transition-new(lesk-photo)) {
		height: 100%;
		object-fit: cover;
	}
	:global(::view-transition-group(lesk-scrim)),
	:global(::view-transition-group(lesk-meta)) {
		animation-duration: 0.35s;
	}
</style>
