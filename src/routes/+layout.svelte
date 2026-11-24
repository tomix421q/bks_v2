<script lang="ts">
	import '../lib/style/layout.css';
	import favicon from '$lib/assets/tiler.png';
	import SiteHeader from '$lib/components/organism/SiteHeader.svelte';
	import SiteFooter from '$lib/components/organism/SiteFooter.svelte';
	import Grain from '$lib/components/atoms/Grain.svelte';
	import MarbleBackdrop from '$lib/components/atoms/MarbleBackdrop.svelte';
	import { onNavigate } from '$app/navigation';
	import { prefersReducedMotion } from 'svelte/motion';

	let { data, children } = $props();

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

<MarbleBackdrop />
<Grain />
<SiteHeader company={data.content.company} />
<main>
	{@render children()}
</main>
<SiteFooter company={data.content.company} />
