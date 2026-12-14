<!--
	Site action (direction Lesk, spec § 5.1): a link when `href` is set, otherwise a button.
	- tile (default): two glazed blue tiles (label + square arrow tile) joined by a 2 px stone grout
	  joint. Sizes `sm` 44 px (header), default 52 px, `wide` 56 px full width (dock, mobile menu).
	  On hover a light glances over the glaze and the arrow passes through its tile.
	- solid: one glazed tile without the arrow tile, for actions like Save. Sizes `xs`, `sm`, `md`.
	- line: semibold text over a grout-coloured line that fills with ink from the left on hover.
	- danger: solid destructive red; every button that deletes something uses it.
	- link: plain text with a growing underline.
	Motion is off with reduced motion.
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils';

	type Props = {
		href?: string;
		variant?: 'tile' | 'solid' | 'line' | 'danger' | 'link';
		/**
		 * `xs` is for compact admin controls (dialog footers, list rows). `wide` is for `tile` only
		 * (full width, 56 px); `tile` reads `sm` and `md`, `solid` reads `xs`, `sm` and `md`, `line`
		 * ignores the size.
		 */
		size?: 'xs' | 'sm' | 'md' | 'wide';
		type?: HTMLButtonAttributes['type'];
		/** Buttons only, e.g. while a form is submitting. */
		disabled?: boolean;
		target?: string;
		/** Links only: the target is saved as a file instead of opened (also skips client routing). */
		download?: boolean;
		rel?: string;
		'aria-label'?: string;
		/** Marks the button saveStatus() tracks (see SaveButton). */
		'data-save-button'?: boolean;
		/** Id of the form a button outside it submits. */
		form?: string;
		/** Buttons only: posts the form to this action instead of its own. */
		formaction?: string;
		/** Buttons only: opens/closes a native `popover` element without JS. */
		popovertarget?: string;
		popovertargetaction?: HTMLButtonAttributes['popovertargetaction'];
		class?: string;
		children: Snippet;
	};

	let {
		href,
		variant = 'tile',
		size = 'md',
		type = 'button',
		class: className,
		children,
		...rest
	}: Props = $props();

	const DANGER_SIZES = {
		xs: 'min-h-10 px-4 text-sm',
		sm: 'min-h-11 px-4 text-[0.9375rem]',
		md: 'min-h-12 px-6 text-base',
		wide: 'min-h-14 px-7 text-base'
	};

	const lesk = $derived(variant === 'tile' || variant === 'line' || variant === 'solid');

	const classes = $derived(
		lesk
			? cn(
					variant === 'line'
						? 'line'
						: [
								'tile',
								variant === 'solid' && 'tile-solid',
								size === 'xs' && 'tile-xs',
								size === 'sm' && 'tile-sm',
								size === 'wide' && 'tile-wide'
							],
					'focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand disabled:pointer-events-none disabled:opacity-60',
					className
				)
			: cn(
					'inline-flex items-center justify-center gap-2 font-medium whitespace-nowrap focus-ring',
					'transition-[background-color,scale] duration-300 ease-(--ease-out-expo) motion-safe:active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60',
					variant === 'danger'
						? cn(
								DANGER_SIZES[size],
								'rounded-xs bg-destructive text-primary-foreground hover:bg-destructive/90'
							)
						: 'link-underline min-h-11 px-0 text-foreground',
					className
				)
	);
</script>

{#snippet content()}
	{#if variant === 'tile'}
		<span class="tile-label">{@render children()}</span>
		<span class="tile-arrow" aria-hidden="true">
			<svg viewBox="0 0 16 16" width="16" height="16">
				<path
					d="M2 8h11M9 4l4 4-4 4"
					fill="none"
					stroke="currentColor"
					stroke-width="1.5"
					stroke-linecap="square"
				/>
			</svg>
		</span>
	{:else if variant === 'solid'}
		<span class="tile-label inline-flex items-center justify-center gap-2"
			>{@render children()}</span
		>
	{:else}
		{@render children()}
	{/if}
{/snippet}

{#if href}
	<a {href} {...rest} class={classes}>{@render content()}</a>
{:else}
	<button {type} {...rest} class={classes}>{@render content()}</button>
{/if}

<style>
	/* ---- tile: the grout joint is the stone showing between the two tiles ---- */
	.tile {
		--h: 3.25rem;
		position: relative;
		display: inline-flex;
		gap: 2px;
		min-height: var(--h);
		overflow: hidden;
		border-radius: 2px;
		background: var(--background);
		color: var(--primary-foreground);
		font-size: 0.9375rem;
		font-weight: 600;
		letter-spacing: 0.005em;
		white-space: nowrap;
		text-decoration: none;
	}
	.tile-sm {
		--h: 2.75rem;
		font-size: 0.875rem;
	}
	.tile-wide {
		--h: 3.5rem;
		width: 100%;
	}
	/* solid: one glazed tile without the arrow tile and the joint, for admin actions like Save. */
	.tile-xs {
		--h: 2.5rem;
		font-size: 0.875rem;
	}
	.tile-xs .tile-label {
		padding-inline: 1rem;
	}
	.tile-solid .tile-label {
		justify-content: center;
	}
	.tile > span {
		display: flex;
		align-items: center;
		background: linear-gradient(180deg, oklch(0.535 0.135 264), var(--brand) 60%);
		box-shadow:
			inset 0 1px 0 oklch(1 0 0 / 0.26),
			inset 0 -1px 0 oklch(0.28 0.12 264 / 0.35);
	}
	.tile-label {
		flex: 1;
		padding-inline: 1.4rem;
	}
	.tile-sm .tile-label {
		padding-inline: 1rem;
	}
	.tile-arrow {
		justify-content: center;
		width: var(--h);
		overflow: hidden;
	}
	/* Light glancing over polished glaze. */
	.tile::after {
		content: '';
		position: absolute;
		inset: 0;
		background: linear-gradient(105deg, transparent 35%, oklch(1 0 0 / 0.32) 50%, transparent 65%);
		translate: -110% 0;
		pointer-events: none;
	}
	.tile:active > span {
		filter: brightness(0.92);
	}
	@media (hover: hover) and (prefers-reduced-motion: no-preference) {
		.tile:hover::after {
			translate: 110% 0;
			transition: translate 1.1s cubic-bezier(0.45, 0, 0.2, 1);
		}
		.tile:hover .tile-arrow svg {
			animation: arrow-through 0.55s var(--ease-out-expo);
		}
	}
	@keyframes arrow-through {
		45% {
			translate: 2.2rem 0;
		}
		46% {
			translate: -2.2rem 0;
		}
	}

	/* ---- line: the secondary action, a grout line that fills with ink from the left ---- */
	.line {
		display: inline-flex;
		align-items: center;
		min-height: 3rem;
		color: var(--foreground);
		font-size: 0.9375rem;
		font-weight: 600;
		text-decoration: none;
		background:
			linear-gradient(var(--foreground), var(--foreground)) left calc(50% + 0.85em) / 0 1px
				no-repeat,
			linear-gradient(var(--grout), var(--grout)) left calc(50% + 0.85em) / 100% 1px no-repeat;
	}
	.line:hover,
	.line:focus-visible {
		background-size:
			100% 1px,
			100% 1px;
	}
	@media (prefers-reduced-motion: no-preference) {
		.line {
			transition: background-size 0.45s var(--ease-out-expo);
		}
	}
</style>
