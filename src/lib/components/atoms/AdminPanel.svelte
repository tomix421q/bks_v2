<!-- One block of an admin page: a heading, a short explanation and its forms. -->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '$lib/utils';

	let {
		heading,
		lead,
		class: className,
		children
	}: { heading: string; lead?: string; class?: string; children: Snippet } = $props();
</script>

<section class={cn('rounded-md border border-border bg-surface p-5 sm:p-6', className)}>
	<h2 class="text-xl font-semibold">{heading}</h2>
	{#if lead}
		<p class="mt-1 text-base text-muted-foreground">{lead}</p>
	{/if}
	<div class="mt-6">
		{@render children()}
	</div>
</section>
