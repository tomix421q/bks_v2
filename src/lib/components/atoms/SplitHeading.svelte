<!--
	Heading whose words slide up and sharpen one after another (after Svelte Bits "Blur Text" /
	"Split Text" and Spell UI "Words Stagger"). Pure CSS, so it starts with the first paint and
	needs no hydration; opacity never drops, so the h1 stays a valid LCP element.
	`accent` paints the last N words with the slow sapphire sheen (`text-shine`).
-->
<script lang="ts">
	import { cn } from '$lib/utils';

	type Props = {
		text: string;
		as?: 'h1' | 'h2' | 'p';
		/** How many trailing words get the accent sheen. */
		accent?: number;
		/** Delay before the first word, in ms. */
		delay?: number;
		class?: string;
	};

	let { text, as = 'h1', accent = 0, delay = 0, class: className }: Props = $props();

	const words = $derived(text.trim().split(/\s+/));
	const STAGGER = 70;
</script>

<svelte:element this={as} class={cn(className)}>
	{#each words as word, i (i)}
		<!-- The sheen sits on an inner span: both effects use `animation`. -->
		<span
			class="inline-block motion-safe:animate-word"
			style:animation-delay="{delay + i * STAGGER}ms"
			>{#if i >= words.length - accent}<span class="text-shine">{word}</span
				>{:else}{word}{/if}</span
		>{i < words.length - 1 ? ' ' : ''}
	{/each}
</svelte:element>
