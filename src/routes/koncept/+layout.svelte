<script lang="ts">
	import { page } from '$app/state';
	import KFooter from './KFooter.svelte';

	let { children } = $props();

	const CONCEPTS = [
		{ href: '/koncept/a', label: 'A Showroom' },
		{ href: '/koncept/b', label: 'B Mozaika' },
		{ href: '/koncept/c', label: 'C Technický list' },
		{ href: '/koncept/d', label: 'D Referencia' },
		{ href: '/koncept/d/galeria', label: 'D Galéria' }
	];

	// Concept D renders its own contact footer.
	const isD = $derived(page.url.pathname.startsWith('/koncept/d'));
</script>

<div class="koncept min-h-svh">
	{@render children()}
	{#if !isD}<KFooter />{/if}

	<!-- Preview-only switcher between concepts, not part of the design. -->
	<nav
		aria-label="Prepínač konceptov"
		class="fixed right-4 bottom-4 z-50 flex gap-1 rounded-sm border border-border bg-card p-1 text-sm"
	>
		{#each CONCEPTS as c (c.href)}
			<a
				href={c.href}
				aria-current={page.url.pathname.startsWith(c.href) ? 'page' : undefined}
				class="rounded-sm px-3 py-2 text-muted-foreground aria-[current=page]:bg-brand aria-[current=page]:text-primary-foreground"
				>{c.label}</a
			>
		{/each}
	</nav>
</div>
