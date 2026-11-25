<!-- One block of an admin page: a compact heading (optional icon), a one-line lead and its forms. -->
<script lang="ts">
	import type { Component, Snippet } from 'svelte';
	import { cn } from '$lib/utils';

	let {
		heading,
		lead,
		icon: Icon,
		class: className,
		actions,
		children
	}: {
		heading: string;
		lead?: string;
		icon?: Component<{ class?: string; 'aria-hidden'?: 'true' }>;
		class?: string;
		/** Small controls on the right of the heading (e.g. a mode toggle). */
		actions?: Snippet;
		children: Snippet;
	} = $props();
</script>

<section class={cn('rounded-md border border-border bg-surface p-4 sm:p-5', className)}>
	<div class="flex items-start gap-3">
		{#if actions}
			<div class="order-last ml-auto shrink-0">{@render actions()}</div>
		{/if}
		{#if Icon}
			<span
				class="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"
			>
				<Icon class="size-[1.125rem]" aria-hidden="true" />
			</span>
		{/if}
		<div class="min-w-0">
			<h2 class="text-lg leading-tight font-semibold">{heading}</h2>
			{#if lead}
				<p class="mt-0.5 text-sm text-muted-foreground">{lead}</p>
			{/if}
		</div>
	</div>
	<div class="mt-4">
		{@render children()}
	</div>
</section>
