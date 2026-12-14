<!--
	Head of a public page: title, description, canonical URL, Open Graph and Twitter card.
	`seo` (origin and share image) comes from the public layout's data, the path from the URL.
-->
<script lang="ts">
	import { page } from '$app/state';
	import { COMPANY } from '$lib/content/site';
	import { pageMeta, type SeoContext } from '$lib/utils/seo';

	let { seo, title, description }: { seo: SeoContext; title: string; description: string } =
		$props();

	const meta = $derived(pageMeta(seo, { path: page.url.pathname, title, description }));
</script>

<svelte:head>
	<title>{meta.title}</title>
	<meta name="description" content={meta.description} />
	<link rel="canonical" href={meta.canonical} />
	<meta property="og:type" content="website" />
	<meta property="og:locale" content="sk_SK" />
	<meta property="og:site_name" content={COMPANY.name} />
	<meta property="og:title" content={meta.title} />
	<meta property="og:description" content={meta.description} />
	<meta property="og:url" content={meta.canonical} />
	<meta property="og:image" content={meta.image.src} />
	<meta property="og:image:width" content={String(meta.image.width)} />
	<meta property="og:image:height" content={String(meta.image.height)} />
	<meta property="og:image:alt" content={meta.image.alt} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={meta.title} />
	<meta name="twitter:description" content={meta.description} />
	<meta name="twitter:image" content={meta.image.src} />
	<meta name="twitter:image:alt" content={meta.image.alt} />
</svelte:head>
