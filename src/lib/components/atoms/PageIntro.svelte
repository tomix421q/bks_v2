<!--
	Page header: optional eyebrow, the one display <h1> of the page (words rise in, see
	SplitHeading), an optional lead sentence and optional actions.
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import Eyebrow from './Eyebrow.svelte';
	import SplitHeading from './SplitHeading.svelte';

	type Props = {
		title: string;
		lead?: string;
		eyebrow?: string;
		/** Trailing words of the title with the sapphire sheen. */
		accent?: number;
		actions?: Snippet;
	};

	let { title, lead, eyebrow, accent = 1, actions }: Props = $props();
</script>

<!-- Entrance: the h1 only slides and sharpens (never fades, it is the LCP element). -->
<header class="page-container pt-intro">
	{#if eyebrow}
		<Eyebrow text={eyebrow} class="mb-6 motion-safe:animate-fade" />
	{/if}
	<SplitHeading text={title} {accent} class="max-w-[14ch] text-display" />
	{#if lead}
		<p
			class="mt-6 max-w-[48ch] text-lead text-muted-foreground motion-safe:animate-rise-fade motion-safe:[animation-delay:320ms]"
		>
			{lead}
		</p>
	{/if}
	{#if actions}
		<div
			class="mt-8 flex flex-wrap items-center gap-3 motion-safe:animate-rise-fade motion-safe:[animation-delay:440ms]"
		>
			{@render actions()}
		</div>
	{/if}
</header>
