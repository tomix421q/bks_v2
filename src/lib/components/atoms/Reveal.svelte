<!--
	Scroll reveal wrapper: the content fades, lifts and sharpens into place when it scrolls into
	view (motion `inView` + `animate`, see attachments/reveal.ts). Visible without JS and with
	reduced motion. For list items use the `reveal` attachment directly.
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import { reveal } from '$lib/attachments/reveal';

	type Props = {
		as?: keyof HTMLElementTagNameMap;
		/** Delay in ms. */
		delay?: number;
		y?: number;
		blur?: number;
		class?: string;
		children: Snippet;
	};

	let { as = 'div', delay = 0, y, blur, class: className, children }: Props = $props();
</script>

<svelte:element this={as} {@attach reveal(delay, { y, blur })} class={className}>
	{@render children()}
</svelte:element>
