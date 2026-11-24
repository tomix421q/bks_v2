<script lang="ts">
	import { PAGES, PHOTOS, pageTitle } from '$lib/content/site';
	import FactList from '$lib/components/atoms/FactList.svelte';
	import PageIntro from '$lib/components/atoms/PageIntro.svelte';
	import PhotoTile from '$lib/components/atoms/PhotoTile.svelte';

	let { data } = $props();

	const P = PAGES.about;
	const [first, second] = [PHOTOS[1], PHOTOS[4]];
</script>

<svelte:head>
	<title>{pageTitle(P.title)}</title>
</svelte:head>

<PageIntro title={P.heading} />

<section class="page-container grid gap-8 pt-16 pb-24 md:grid-cols-12 md:pt-24 md:pb-40">
	<div class="md:col-span-6">
		<!-- aboutHtml comes from the seed or from the admin, which sanitizes it on save (ticket 05). -->
		<div
			class="max-w-[60ch] text-lg leading-relaxed text-muted-foreground md:text-xl [&_a]:underline [&_a]:underline-offset-4 [&_li]:mb-2 [&_ol]:mb-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:mb-4 [&_strong]:font-medium [&_strong]:text-foreground [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-6"
		>
			<!-- eslint-disable-next-line svelte/no-at-html-tags -->
			{@html data.content.aboutHtml}
		</div>
		<div class="mt-8"><FactList facts={data.content.facts} /></div>
	</div>
	<div class="grid grid-cols-2 gap-4 md:col-span-5 md:col-start-8">
		<PhotoTile photo={first} class="aspect-[4/5]" />
		<PhotoTile photo={second} class="mt-16 aspect-[4/5]" />
	</div>
</section>
