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
		'inline-flex size-10 shrink-0 items-center justify-center rounded-full focus-ring',
		'transition-[background-color,box-shadow,color,scale] duration-200 disabled:pointer-events-none disabled:opacity-60 motion-safe:active:scale-95 [&_svg]:size-[1.125rem]',
		// Shared glass recipe with the light fill, so the blurred photo shows through the button.
		active
			? 'border border-primary bg-(image:--button-primary) text-primary-foreground shadow-(--button-primary-shadow)'
			: 'glass text-foreground hover:[--glass-current:var(--glass-fill-hover)] hover:glass-lifted',
		tone === 'danger' &&
			!active &&
			'hover:border-destructive hover:text-primary-foreground hover:[--glass-current:var(--destructive)]',
		className
	)}
>
	{@render children()}
</button>
