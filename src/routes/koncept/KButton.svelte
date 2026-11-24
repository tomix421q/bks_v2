<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '$lib/utils';

	type Variant = 'primary' | 'secondary' | 'link';

	let {
		href,
		variant = 'primary',
		class: className,
		children
	}: { href: string; variant?: Variant; class?: string; children: Snippet } = $props();

	const VARIANTS: Record<Variant, string> = {
		primary: 'bg-brand text-primary-foreground hover:bg-brand-hover px-6',
		secondary:
			'border border-border bg-transparent text-foreground hover:border-foreground/40 px-6',
		link: 'text-primary underline-offset-4 hover:underline'
	};
</script>

<a
	{href}
	class={cn(
		'inline-flex min-h-12 items-center justify-center gap-2 rounded-sm text-base font-semibold transition-colors duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
		VARIANTS[variant],
		className
	)}
>
	{@render children()}
</a>
