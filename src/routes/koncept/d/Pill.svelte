<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '$lib/utils';

	let {
		href,
		primary = false,
		class: className,
		children
	}: { href: string; primary?: boolean; class?: string; children: Snippet } = $props();
</script>

<a
	{href}
	class={cn(
		'inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-base font-medium transition-colors duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
		primary
			? 'bg-brand text-primary-foreground hover:bg-brand-hover'
			: 'border border-border text-foreground hover:bg-surface',
		className
	)}
>
	{@render children()}
</a>
