<!--
	Section opening: optional eyebrow, the h2, optional lead, and optional actions aligned
	to the right on wide screens. Revealed on scroll as one block.
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '$lib/utils';
	import Eyebrow from './Eyebrow.svelte';
	import Reveal from './Reveal.svelte';
	import SplitHeading from './SplitHeading.svelte';

	type Props = {
		title: string;
		eyebrow?: string;
		lead?: string;
		size?: 'heading' | 'statement';
		actions?: Snippet;
		class?: string;
	};

	let { title, eyebrow, lead, size = 'heading', actions, class: className }: Props = $props();
</script>

<Reveal class={cn('flex flex-wrap items-end justify-between gap-x-8 gap-y-5', className)}>
	<div class="min-w-0">
		{#if eyebrow}<Eyebrow text={eyebrow} class="mb-4" />{/if}
		<!-- Statements carry the light sapphire accent on their last word, plain section headings don't. -->
		<SplitHeading
			as="h2"
			text={title}
			animate={false}
			accent={size === 'statement' ? 1 : 0}
			class={size === 'statement' ? 'max-w-[18ch] text-statement' : 'text-heading'}
		/>
		{#if lead}<p class="mt-2 max-w-[52ch] text-base text-muted-foreground">{lead}</p>{/if}
	</div>
	{#if actions}<div class="flex flex-wrap gap-3">{@render actions()}</div>{/if}
</Reveal>
