<script lang="ts">
	import { KONCEPT_CONTENT as C } from '$lib/content/koncept';
	import PhotoTile from '../../PhotoTile.svelte';
	import FactList from '../FactList.svelte';
	import PageIntro from '../PageIntro.svelte';

	const [first, second] = [C.photos[1], C.photos[4]];
</script>

<svelte:head>
	<title>O nás · Koncept D · BKS Obkladačské práce</title>
</svelte:head>

<main>
	<PageIntro title={C.approachHeading} />
	<section
		class="mx-auto grid max-w-[1296px] gap-8 px-4 pt-16 md:grid-cols-12 md:px-16 md:pt-24"
	>
		<div class="md:col-span-6">
			{#each C.approach as p (p)}
				<p class="mb-4 max-w-[60ch] text-lg leading-relaxed text-muted-foreground md:text-xl">
					{p}
				</p>
			{/each}
			<div class="mt-8"><FactList facts={C.facts} /></div>
		</div>
		<div class="grid grid-cols-2 gap-4 md:col-span-5 md:col-start-8">
			<PhotoTile photo={first} class="aspect-[4/5] rounded-md" />
			<PhotoTile photo={second} class="mt-16 aspect-[4/5] rounded-md" />
		</div>
	</section>
	<div class="pb-24 md:pb-40"></div>
</main>
