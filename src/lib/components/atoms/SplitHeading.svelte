<!--
	Heading whose words slide up and sharpen one after another (after Svelte Bits "Blur Text" /
	"Split Text" and Spell UI "Words Stagger"). Pure CSS, so it starts with the first paint and
	needs no hydration; opacity never drops, so the h1 stays a valid LCP element.
	`accent` sets the last N words in Manrope Light with the slow sapphire sheen (`type-accent`,
	`text-shine`). At least one word always stays plain, so a one-word title has no accent: the
	accent is a contrast of weight and colour, not a colour for the whole heading.
-->
<script lang="ts">
	import { cn } from '$lib/utils';
	import { bindPrepositions } from '$lib/utils/prepositions';

	type Props = {
		text: string;
		as?: 'h1' | 'h2' | 'p';
		/** How many trailing words get the accent sheen. */
		accent?: number;
		/** Delay before the first word, in ms. */
		delay?: number;
		/** Off for headings below the fold that are revealed by their section instead. */
		animate?: boolean;
		class?: string;
	};

	let {
		text,
		as = 'h1',
		accent = 0,
		delay = 0,
		animate = true,
		class: className
	}: Props = $props();

	// Split on ordinary spaces only: a one-letter preposition stays glued to its word
	// (non-breaking space), so the pair slides in and wraps as one.
	const words = $derived(
		bindPrepositions(text)
			.trim()
			.split(/[ \t\r\n]+/)
	);
	const accented = $derived(Math.min(accent, words.length - 1));
	const STAGGER = 70;
</script>

<svelte:element this={as} class={cn(className)}>
	{#each words as word, i (i)}
		<!-- The sheen sits on an inner span: both effects use `animation`. -->
		<span
			class={animate ? 'inline-block motion-safe:animate-word' : undefined}
			style:animation-delay={animate ? `${delay + i * STAGGER}ms` : undefined}
			>{#if i >= words.length - accented}<span class="text-shine type-accent">{word}</span
				>{:else}{word}{/if}</span
		>{i < words.length - 1 ? ' ' : ''}
	{/each}
</svelte:element>
