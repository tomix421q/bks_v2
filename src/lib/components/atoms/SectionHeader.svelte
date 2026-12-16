<!--
	Section opening (direction Lesk): the h2 in Bodoni on the left, an optional lead under it and an
	optional action (usually a `line` button) on the right. No eyebrow, no motion.
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '$lib/utils';
	import { bindPrepositions } from '$lib/utils/prepositions';

	type Props = {
		title: string;
		lead?: string;
		actions?: Snippet;
		class?: string;
	};

	let { title, lead, actions, class: className }: Props = $props();
</script>

<div class={cn('flex flex-wrap items-end justify-between gap-x-8 gap-y-2', className)}>
	<div class="min-w-0">
		<h2 class="type-display text-section">{bindPrepositions(title)}</h2>
		{#if lead}<p class="mt-3 max-w-[34rem] text-muted-foreground">{bindPrepositions(lead)}</p>{/if}
	</div>
	{#if actions}<div class="flex flex-wrap items-center gap-x-7">{@render actions()}</div>{/if}
</div>
