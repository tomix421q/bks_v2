<script lang="ts">
	import { KONCEPT_CONTENT as C } from '$lib/content/koncept';
	import PageIntro from '../PageIntro.svelte';
	import Pill from '../Pill.svelte';
	import ServiceList from '../ServiceList.svelte';
</script>

<svelte:head>
	<title>Služby · Koncept D · BKS Obkladačské práce</title>
</svelte:head>

<main>
	<PageIntro title="Služby" lead={C.servicesLead} />
	<section class="mx-auto max-w-[1296px] px-4 pt-16 md:px-16 md:pt-24">
		<h2 class="text-base font-medium">{C.servicesHeading}</h2>
		<div class="mt-4"><ServiceList services={C.services} /></div>
	</section>
	<section class="mx-auto max-w-[1296px] px-4 pt-16 pb-24 md:px-16 md:pt-24 md:pb-40">
		<h2 class="text-[32px] leading-tight font-medium tracking-[-0.03em] md:text-[40px]">
			{C.extrasHeading}
		</h2>
		<ul class="mt-6 grid max-w-3xl gap-x-8 gap-y-2 text-lg text-muted-foreground sm:grid-cols-2">
			{#each C.extras as e (e)}<li>{e}</li>{/each}
		</ul>
		<div class="mt-8"><Pill href={C.cta.href} primary>{C.cta.primary}</Pill></div>
	</section>
</main>
