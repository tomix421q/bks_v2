<!--
	Site action (concept Mramor): a link when `href` is set, otherwise a button.
	- primary: sapphire gradient with an inner highlight, coloured glow and a light sweep on hover
	  (sweep after Magic UI "Shimmer Button"), pulled slightly towards the pointer (after
	  Svelte Bits "Magnet", see attachments/magnetic.ts).
	- glass: the shared glass recipe, brighter on hover, same sweep and magnet.
	- danger: solid destructive red; every button that deletes something uses it.
	- link: plain text with a growing underline.
	`arrow` adds an arrow that slides right on hover. All motion is off with reduced motion.
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import { cn } from '$lib/utils';
	import { magnetic } from '$lib/attachments/magnetic';

	type Props = {
		href?: string;
		variant?: 'primary' | 'glass' | 'danger' | 'link';
		/** `xs` is for compact admin controls (dialog footers, list rows). */
		size?: 'xs' | 'sm' | 'md' | 'lg';
		arrow?: boolean;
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
		variant = 'primary',
		size = 'md',
		arrow = false,
		type = 'button',
		class: className,
		children,
		...rest
	}: Props = $props();

	const SIZES = {
		xs: 'min-h-10 px-4 text-sm',
		sm: 'min-h-11 px-4 text-[0.9375rem]',
		md: 'min-h-12 px-6 text-base',
		lg: 'min-h-14 px-7 text-base sm:text-lg'
	};

	const VARIANTS = {
		primary:
			'bg-(image:--button-primary) text-primary-foreground shadow-(--button-primary-shadow) hover:shadow-(--button-primary-shadow-hover)',
		glass:
			'glass text-foreground hover:glass-lifted hover:[--glass-current:var(--glass-fill-hover)]',
		danger: 'bg-destructive text-primary-foreground shadow-sm hover:bg-destructive/90',
		link: 'link-underline min-h-11 rounded-none px-0 text-foreground'
	};

	const solid = $derived(variant !== 'link');

	const classes = $derived(
		cn(
			'group/button relative isolate inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-medium whitespace-nowrap focus-ring',
			'transition-[box-shadow,background-color,scale] duration-300 ease-(--ease-out-expo) motion-safe:active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60',
			solid && SIZES[size],
			VARIANTS[variant],
			// Light sweep: a diagonal highlight crosses the button once on hover.
			solid &&
				'before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:-translate-x-full before:bg-(image:--button-shine) motion-safe:before:transition-transform motion-safe:before:duration-700 motion-safe:before:ease-(--ease-out-expo) motion-safe:hover:before:translate-x-full',
			className
		)
	);

	const pull = $derived(solid ? magnetic(0.18) : undefined);
</script>

{#snippet content()}
	{@render children()}
	{#if arrow}
		<ArrowRight
			aria-hidden="true"
			class="size-[1.1em] shrink-0 transition-transform duration-300 ease-(--ease-out-expo) motion-safe:group-hover/button:translate-x-1"
		/>
	{/if}
{/snippet}

{#if href}
	<a {href} {...rest} {@attach pull} class={classes}>{@render content()}</a>
{:else}
	<button {type} {...rest} {@attach pull} class={classes}>{@render content()}</button>
{/if}
