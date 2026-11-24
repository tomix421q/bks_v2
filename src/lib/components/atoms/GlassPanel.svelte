<!--
	Frosted glass surface for elements floating above photos or scrolling content (spec § 0 "Sklo").
	This is the only place with the glass recipe; never copy these classes elsewhere.
	Background stays at >= 85 % so text keeps 4.5:1 even over the brightest photo. Without
	backdrop-filter support the surface is opaque.
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes, HTMLAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils';

	type Props = HTMLAttributes<HTMLElement> &
		Pick<HTMLAnchorAttributes, 'href'> & {
			/** Rendered element, e.g. `nav`, `a` or `ul`. */
			as?: keyof HTMLElementTagNameMap;
			class?: string;
			children?: Snippet;
		};

	let { as = 'div', class: className, children, ...rest }: Props = $props();
</script>

<svelte:element
	this={as}
	{...rest}
	class={cn(
		'border border-hairline bg-background/85 bg-(image:--glass-edge) shadow-(--glass-highlight) backdrop-blur-md backdrop-saturate-150',
		'supports-[not(backdrop-filter:blur(1px))]:bg-background',
		className
	)}
>
	{@render children?.()}
</svelte:element>
