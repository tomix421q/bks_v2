<!-- Concept D, gallery subpage: same intro and card as the homepage. -->
<script lang="ts">
	import { KONCEPT_CONTENT as C } from '$lib/content/koncept';
	import PageIntro from '../PageIntro.svelte';
	import WorkCard from '../WorkCard.svelte';
</script>

<svelte:head>
	<title>Galéria · Koncept D · BKS Obkladačské práce</title>
</svelte:head>

<main>
	<PageIntro
		title="Galéria"
		lead="Kúpeľne, sprchy a podlahy z našich zákaziek. Najnovšie hore, kliknutím fotku zväčšíte."
	/>
	<section class="mx-auto max-w-[1296px] px-4 pt-16 pb-24 md:px-16 md:pt-24 md:pb-40">
		<h2 class="sr-only">Všetky fotky</h2>
		<ul class="grid gap-x-8 gap-y-12 sm:grid-cols-2 md:grid-cols-3">
			{#each C.photos as photo (photo.src)}
				<li><WorkCard {photo} /></li>
			{/each}
		</ul>
	</section>
</main>
