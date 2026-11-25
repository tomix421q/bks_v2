<!--
	Small round icon-only button for compact admin controls (e.g. on a photo). `label` is required:
	it is the accessible name and the hover tooltip. `active` shows a pressed state (e.g. pinned),
	`tone="danger"` a destructive action. Accepts native button attributes such as `popovertarget`.
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils';

	type Props = Omit<HTMLButtonAttributes, 'children' | 'aria-label' | 'title'> & {
		label: string;
		active?: boolean;
		tone?: 'default' | 'danger';
		children: Snippet;
	};

	let {
		label,
		active = false,
		tone = 'default',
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
		'inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-border shadow-sm focus-ring',
		'transition-[background-color,color,scale] duration-200 disabled:pointer-events-none disabled:opacity-60 motion-safe:active:scale-95 [&_svg]:size-[1.125rem]',
		active
			? 'border-primary bg-primary text-primary-foreground hover:bg-primary/90'
			: 'bg-background/85 text-foreground backdrop-blur-sm hover:bg-background',
		tone === 'danger' &&
			!active &&
			'hover:border-destructive hover:bg-destructive hover:text-primary-foreground',
		className
	)}
>
	{@render children()}
</button>
