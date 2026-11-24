<script lang="ts">
	import '../lib/style/layout.css';
	import favicon from '$lib/assets/tiler.png';
	import SiteHeader from '$lib/components/organism/SiteHeader.svelte';
	import SiteFooter from '$lib/components/organism/SiteFooter.svelte';

	let { children } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<SiteHeader />
<main>
	{@render children()}
</main>
<SiteFooter />
