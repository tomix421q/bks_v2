<script lang="ts">
	import '../lib/style/layout.css';
	import favicon from '$lib/assets/tiler.png';
	import Grain from '$lib/components/atoms/Grain.svelte';
	import { onNavigate } from '$app/navigation';
	import { prefersReducedMotion } from 'svelte/motion';

	let { children } = $props();

	// Crossfade between pages (styles in layout.css). Skipped without browser support,
	// with reduced motion and for same-page navigations (e.g. ?strana= in the gallery).
	onNavigate((navigation) => {
		if (!document.startViewTransition || prefersReducedMotion.current) return;
		if (navigation.from?.url.pathname === navigation.to?.url.pathname) return;

		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<Grain />
{@render children()}
