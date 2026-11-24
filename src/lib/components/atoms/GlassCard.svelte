<!--
	Glass content card (concept Mramor): the shared glass recipe (via GlassPanel), large radius,
	a soft light that follows the cursor (after Svelte Bits "Spotlight Card" / Magic UI
	"Magic Card", see attachments/spotlight.ts) and a gentle lift on hover.
	`interactive` turns on the hover effects; static cards (forms, contact panels) leave it off.
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '$lib/utils';
	import { spotlight } from '$lib/attachments/spotlight';
	import GlassPanel from './GlassPanel.svelte';

	type Props = {
		as?: keyof HTMLElementTagNameMap;
		interactive?: boolean;
		class?: string;
		children: Snippet;
	};

	let { as = 'div', interactive = false, class: className, children }: Props = $props();
</script>

<GlassPanel
	{as}
	{@attach interactive ? spotlight() : undefined}
	class={cn(
		'relative isolate rounded-3xl',
		interactive && [
			'group/card transition-[box-shadow,translate] duration-500 ease-(--ease-out-expo) hover:glass-lifted motion-safe:hover:-translate-y-1',
			// Cursor light: painted under the content, fades in on hover.
			'before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:opacity-0 before:transition-opacity before:duration-500',
			'before:bg-[radial-gradient(420px_circle_at_var(--spot-x,50%)_var(--spot-y,0%),var(--glass-spotlight),transparent_60%)] hover:before:opacity-100',
			// Lit edge: the same light, masked to a 1 px ring, so the border nearest the cursor glows.
			'after:pointer-events-none after:absolute after:-inset-px after:rounded-[inherit] after:p-px after:opacity-0 after:transition-opacity after:duration-500 hover:after:opacity-100',
			'after:bg-[radial-gradient(260px_circle_at_var(--spot-x,50%)_var(--spot-y,0%),var(--glass-edge-light),transparent_70%)]',
			'after:[mask:linear-gradient(#000_0_0)_content-box_exclude,linear-gradient(#000_0_0)]'
		],
		className
	)}
>
	{@render children()}
</GlassPanel>
