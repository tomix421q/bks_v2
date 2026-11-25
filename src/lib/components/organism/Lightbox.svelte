<!--
	Full-screen photo viewer over a list of photos. `index` is the open photo, `null` means closed;
	the opener sets it. Built on a native modal <dialog>, which gives the focus trap, Esc and the
	return of focus to the tile that opened it. Arrows, ← → and swipe page through the list in order.
-->
<script lang="ts">
	import { tick } from 'svelte';
	import ChevronLeft from '@lucide/svelte/icons/chevron-left';
	import ChevronRight from '@lucide/svelte/icons/chevron-right';
	import X from '@lucide/svelte/icons/x';
	import type { Photo } from '$lib/content/site';
	import { UI_TEXT } from '$lib/content/site';
	import { step, swipeDirection, type Direction } from '$lib/utils/lightbox';
	import GlassPanel from '$lib/components/atoms/GlassPanel.svelte';

	let { photos, index = $bindable(null) }: { photos: Photo[]; index: number | null } = $props();

	const T = UI_TEXT.lightbox;

	let dialog = $state<HTMLDialogElement>();
	const photo = $derived(index === null ? undefined : photos[index]);

	// The photo list is the source of truth: the dialog follows `index`, and Esc / backdrop clicks write back.
	$effect(() => {
		if (!dialog) return;
		if (photo && !dialog.open) dialog.showModal();
		else if (!photo && dialog.open) dialog.close();
	});

	async function go(direction: Direction) {
		if (index === null) return;
		index = step(index, photos.length, direction);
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
		const direction = swipeDirection(t.clientX - touchStart.x, t.clientY - touchStart.y);
		touchStart = null;
		if (direction) go(direction);
	}

	// A click on the dimmed area (the dialog itself, not its content) closes the viewer.
	function onclick(event: MouseEvent) {
		if (event.target === dialog) index = null;
	}

	const NAV_BUTTON =
		'absolute z-10 inline-flex size-12 items-center justify-center rounded-full text-foreground focus-ring transition-opacity duration-200 disabled:pointer-events-none disabled:opacity-0';
</script>

<dialog
	bind:this={dialog}
	aria-label={T.label}
	onclose={() => (index = null)}
	{onkeydown}
	{onclick}
	{ontouchstart}
	{ontouchend}
	class="m-0 size-full max-h-none max-w-none bg-transparent p-0 text-foreground backdrop:bg-background/90 backdrop:backdrop-blur-md"
>
	{#if photo && index !== null}
		<div class="relative flex size-full flex-col items-center justify-center gap-4 p-4 sm:p-8">
			<GlassPanel
				as="button"
				strong
				type="button"
				aria-label={T.close}
				title={T.close}
				onclick={() => (index = null)}
				class="{NAV_BUTTON} top-4 right-4"
			>
				<X class="size-5" aria-hidden="true" />
			</GlassPanel>

			<!-- Re-created per photo so each one fades in (motion-safe only). -->
			{#key photo.src}
				<img
					src={photo.src}
					srcset={photo.srcset}
					sizes="100vw"
					width={photo.width}
					height={photo.height}
					alt={photo.alt}
					class="min-h-0 max-w-full flex-1 rounded-2xl object-contain motion-safe:animate-fade"
				/>
			{/key}

			<p class="max-w-prose text-center text-base leading-normal">
				<!-- Only the owner's caption; the generic fallback stays in `alt` for screen readers. -->
				{#if photo.title}
					<span class="mb-1 line-clamp-2">{photo.title}</span>
				{/if}
				<span class="block text-sm text-muted-foreground"
					>{T.position(index + 1, photos.length)}</span
				>
			</p>

			<GlassPanel
				as="button"
				strong
				type="button"
				aria-label={T.previous}
				title={T.previous}
				disabled={index === 0}
				onclick={() => go('prev')}
				class="{NAV_BUTTON} top-1/2 left-3 -translate-y-1/2"
			>
				<ChevronLeft class="size-6" aria-hidden="true" />
			</GlassPanel>
			<GlassPanel
				as="button"
				strong
				type="button"
				aria-label={T.next}
				title={T.next}
				disabled={index === photos.length - 1}
				onclick={() => go('next')}
				class="{NAV_BUTTON} top-1/2 right-3 -translate-y-1/2"
			>
				<ChevronRight class="size-6" aria-hidden="true" />
			</GlassPanel>
		</div>
	{/if}
</dialog>
