<!--
	Small square icon-only button for compact admin controls (e.g. on a photo), direction Lesk:
	flat, 2 px corners, a grout hairline. `label` is required: it is the accessible name and the
	hover tooltip. `active` shows a pressed state (e.g. pinned), `tone="danger"` a destructive
	action, `overlay` a smaller, quiet look for buttons placed on a photo. Accepts native button
	attributes such as `popovertarget`.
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
		'inline-flex shrink-0 items-center justify-center rounded-xs focus-ring',
		'transition-[background-color,border-color,color,scale] duration-200 disabled:pointer-events-none disabled:opacity-60 motion-safe:active:scale-95',
		overlay ? 'size-8 [&_svg]:size-4' : 'size-10 [&_svg]:size-[1.125rem]',
		active
			? cn('bg-primary text-primary-foreground', !overlay && 'border border-primary')
			: overlay
				? // Over a photo: a light, half-transparent fill; the destructive one is faintly red
					// so it is never mistaken for the others.
					tone === 'danger'
					? 'bg-destructive/70 text-primary-foreground hover:bg-destructive'
					: 'bg-background/80 text-foreground hover:bg-background'
				: cn(
						'border border-grout bg-background text-foreground hover:bg-surface',
						tone === 'danger' &&
							'hover:border-destructive hover:bg-destructive hover:text-primary-foreground'
					),
		className
	)}
>
	{@render children()}
</button>
