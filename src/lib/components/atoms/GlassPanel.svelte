<!--
	Glass surface for floating elements (nav, captions over photos, mobile menu).
	The recipe lives in the `glass` utility in layout.css; never copy its declarations.
	`strong` raises the fill to >= 84 % for text over photos (4.5:1 over the brightest photo).
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes, HTMLAttributes, HTMLButtonAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils';

	type Props = HTMLAttributes<HTMLElement> &
		Pick<HTMLAnchorAttributes, 'href'> &
		Pick<HTMLButtonAttributes, 'type' | 'disabled'> & {
			/** Rendered element, e.g. `nav`, `a` or `ul`. */
			as?: keyof HTMLElementTagNameMap;
			/** Over photos: a nearly opaque fill. */
			strong?: boolean;
			class?: string;
			children?: Snippet;
		};

	let { as = 'div', strong = false, class: className, children, ...rest }: Props = $props();
</script>

<svelte:element this={as} {...rest} class={cn('glass', strong && 'glass-strong', className)}>
	{@render children?.()}
</svelte:element>
