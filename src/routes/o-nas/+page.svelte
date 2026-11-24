<script lang="ts">
	import { FACTS, PAGES, PHOTOS, pageTitle } from '$lib/content/site';
	import FactList from '$lib/components/atoms/FactList.svelte';
	import PageIntro from '$lib/components/atoms/PageIntro.svelte';
	import PhotoTile from '$lib/components/atoms/PhotoTile.svelte';

	const P = PAGES.about;
	const [first, second] = [PHOTOS[1], PHOTOS[4]];
</script>

<svelte:head>
	<title>{pageTitle(P.title)}</title>
</svelte:head>

<PageIntro title={P.heading} />

<section class="page-container grid gap-8 pt-16 pb-24 md:grid-cols-12 md:pt-24 md:pb-40">
	<div class="md:col-span-6">
		{#each P.paragraphs as p (p)}
			<p class="mb-4 max-w-[60ch] text-lg leading-relaxed text-muted-foreground md:text-xl">{p}</p>
		{/each}
		<div class="mt-8"><FactList facts={FACTS} /></div>
	</div>
	<div class="grid grid-cols-2 gap-4 md:col-span-5 md:col-start-8">
		<PhotoTile photo={first} class="aspect-[4/5]" />
		<PhotoTile photo={second} class="mt-16 aspect-[4/5]" />
	</div>
</section>
