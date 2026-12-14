<!--
	Public website shell in the direction Lesk (data-theme switches the tokens in layout.css).
	The admin area has its own layout without the header, footer and skylight.
-->
<script lang="ts">
	import SiteHeader from '$lib/components/organism/SiteHeader.svelte';
	import SiteFooter from '$lib/components/organism/SiteFooter.svelte';
	import AdminCorner from '$lib/components/organism/AdminCorner.svelte';
	import CtaDock from '$lib/components/atoms/CtaDock.svelte';
	import Skylight from '$lib/components/atoms/Skylight.svelte';
	import { jsonLdScript } from '$lib/utils/seo';
	// Same file as the latin @font-face in layout.css, so the preload hits the hashed asset.
	import displayFont from '@fontsource-variable/bodoni-moda/files/bodoni-moda-latin-opsz-normal.woff2?url';

	let { data, children } = $props();
</script>

<svelte:head>
	<link rel="preload" href={displayFont} as="font" type="font/woff2" crossorigin="anonymous" />
	<!-- Escaped by jsonLdScript, so owner-typed text cannot break out of the script tag. -->
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html jsonLdScript(data.localBusiness)}
	<!-- Cookie-less analytics, only on the public pages and only when configured. -->
	{#if data.analytics}
		<script defer src={data.analytics.src} data-website-id={data.analytics.websiteId}></script>
	{/if}
</svelte:head>

<div data-theme="lesk" class="contents">
	<Skylight />
	<SiteHeader company={data.content.company} logo={data.appearance.logo ?? undefined} />
	<main>
		{@render children()}
	</main>
	<SiteFooter company={data.content.company} />
	<CtaDock company={data.content.company} />
	<AdminCorner isAdmin={data.isAdmin} />
</div>
