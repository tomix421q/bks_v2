<!--
	Small round icon-only button for compact admin controls (e.g. on a photo). `label` is required:
	it is the accessible name and the hover tooltip. `active` shows a pressed state (e.g. pinned),
	`tone="danger"` a destructive action, `overlay` a smaller, quiet smoked-glass look for buttons
	placed on a photo. Accepts native button attributes such as `popovertarget`.
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils';

	type Props = Omit<HTMLButtonAttributes, 'children' | 'aria-label' | 'title'> & {
		label: string;
		active?: boolean;
		tone?: 'default' | 'danger';
		overlay?: boolean;
		children: Snippet;
	};

	let {
		label,
		active = false,
		tone = 'default',
		overlay = false,
		type = 'button',
		class: className,
		children,
		...rest
	}: Props = $props();
</script>

<button
	{type}
	aria-label={label}
	title={label}
	{...rest}
	class={cn(
		'inline-flex shrink-0 items-center justify-center rounded-full focus-ring',
		'transition-[background-color,border-color,box-shadow,color,scale] duration-200 disabled:pointer-events-none disabled:opacity-60 motion-safe:active:scale-95',
		overlay ? 'size-8 [&_svg]:size-4' : 'size-10 [&_svg]:size-[1.125rem]',
		active
			? cn(
					'bg-(image:--button-primary) text-primary-foreground',
					!overlay && 'border border-primary'
				)
			: overlay
				? // Over a photo: a light, half-transparent blur, no border, sheen or shadow;
					// the destructive one is faintly red so it is never mistaken for the others.
					tone === 'danger'
					? 'bg-destructive/35 text-primary-foreground backdrop-blur-sm hover:bg-destructive/70'
					: 'bg-background/60 text-foreground backdrop-blur-sm hover:bg-background/80'
				: // Shared glass recipe on light surfaces.
					cn(
						'glass text-foreground hover:[--glass-current:var(--glass-fill-hover)] hover:glass-lifted',
						tone === 'danger' &&
							'hover:text-primary-foreground hover:[--glass-current:var(--destructive)]'
					),
		className
	)}
>
	{@render children()}
</button>
