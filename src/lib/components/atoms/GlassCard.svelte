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
			'before:bg-[radial-gradient(420px_circle_at_var(--spot-x,50%)_var(--spot-y,0%),var(--glass-spotlight),transparent_60%)] hover:before:opacity-100'
		],
		className
	)}
>
	{@render children()}
</GlassPanel>
