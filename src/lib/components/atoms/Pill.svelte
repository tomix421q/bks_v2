<!-- Rounded pill action: a link when `href` is set, otherwise a button. -->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils';

	type Props = {
		href?: string;
		primary?: boolean;
		type?: HTMLButtonAttributes['type'];
		class?: string;
		children: Snippet;
	};

	let { href, primary = false, type = 'button', class: className, children }: Props = $props();

	const classes = $derived(
		cn(
			'focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-base font-medium whitespace-nowrap transition-[color,background-color,scale] duration-200 ease-out motion-safe:active:scale-[0.97]',
			primary
				? 'bg-brand text-primary-foreground hover:bg-brand-hover'
				: 'border border-border text-foreground hover:bg-surface',
			className
		)
	);
</script>

{#if href}
	<a {href} class={classes}>{@render children()}</a>
{:else}
	<button {type} class={classes}>{@render children()}</button>
{/if}
