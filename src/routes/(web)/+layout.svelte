<!-- Public website shell. The admin area has its own layout without the header and footer. -->
<script lang="ts">
	import SiteHeader from '$lib/components/organism/SiteHeader.svelte';
	import SiteFooter from '$lib/components/organism/SiteFooter.svelte';
	import AdminCorner from '$lib/components/organism/AdminCorner.svelte';
	import MarbleBackdrop from '$lib/components/atoms/MarbleBackdrop.svelte';
	import { jsonLdScript } from '$lib/utils/seo';

	let { data, children } = $props();
</script>

<svelte:head>
	<!-- Escaped by jsonLdScript, so owner-typed text cannot break out of the script tag. -->
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html jsonLdScript(data.localBusiness)}
	<!-- Cookie-less analytics, only on the public pages and only when configured. -->
	{#if data.analytics}
		<script defer src={data.analytics.src} data-website-id={data.analytics.websiteId}></script>
	{/if}
</svelte:head>

<MarbleBackdrop />
<SiteHeader company={data.content.company} logo={data.appearance.logo ?? undefined} />
<main>
	{@render children()}
</main>
<SiteFooter company={data.content.company} />
<AdminCorner isAdmin={data.isAdmin} />
