<!-- Concept D, after guymoorhouse.com: display headline, loose photo collage, compact lists. -->
<script lang="ts">
	import { KONCEPT_CONTENT as C, type Photo } from '$lib/content/koncept';
	import PhotoTile from '../PhotoTile.svelte';
	import FactList from './FactList.svelte';
	import PageIntro from './PageIntro.svelte';
	import ServiceList from './ServiceList.svelte';
	import Pill from './Pill.svelte';
	import WorkCard from './WorkCard.svelte';

	const [p17, p18, p15, p23] = C.photos;

	// Collage: offset tiles that bleed off the viewport edges. Positions are % of the collage box.
	const COLLAGE: { photo: Photo; cls: string; eager?: boolean }[] = [
		{
			photo: p17,
			cls: 'left-[5%] top-[0%] w-[50%] md:left-[-3%] md:top-[22%] md:w-[23%]',
			eager: true
		},
		{
			photo: p15,
			cls: 'left-[62%] top-[14%] w-[45%] md:left-[30%] md:top-[6%] md:w-[29%]',
			eager: true
		},
		{ photo: p18, cls: 'left-[-8%] top-[44%] w-[38%] md:left-[75%] md:top-[-34%] md:w-[26%]' },
		{ photo: p23, cls: 'left-[52%] top-[56%] w-[50%] md:left-[65%] md:top-[18%] md:w-[29%]' }
	];

	const workPreview = C.photos.slice(0, 6);
	const container = 'mx-auto max-w-[1296px] px-4 md:px-16';
</script>

<svelte:head>
	<title>Koncept D · BKS Obkladačské práce</title>
</svelte:head>

<main>
	<PageIntro title={C.slogan} lead={C.lead} />

	<!-- Collage -->
	<section
		aria-label="Výber z našej práce"
		class="relative mt-12 h-[160vw] overflow-x-clip md:mt-0 md:h-[680px]"
	>
		{#each COLLAGE as tile (tile.photo.src)}
			<PhotoTile
				photo={tile.photo}
				eager={tile.eager}
				class="absolute! aspect-[4/5] rounded-md {tile.cls}"
			/>
		{/each}
		<div
			class="absolute bottom-0 left-1/2 -translate-x-1/2 md:right-[8%] md:bottom-[10%] md:left-auto md:translate-x-0"
		>
			<Pill href={C.cta.href} primary>{C.cta.primary}</Pill>
		</div>
	</section>

	<!-- Services as a compact list, after "Recent contracts" -->
	<section class="{container} mt-16 md:mt-24">
		<h2 class="text-base font-medium">{C.servicesHeading}</h2>
		<div class="mt-4"><ServiceList services={C.services} /></div>
	</section>

	<!-- Work preview, after "Selected projects" -->
	<section class="{container} mt-24 md:mt-32">
		<div class="flex flex-wrap items-end justify-between gap-4">
			<div>
				<h2 class="text-[32px] leading-tight font-medium tracking-[-0.03em] md:text-[40px]">
					{C.workHeading}
				</h2>
				<p class="mt-1 text-base text-muted-foreground">{C.workLead}</p>
			</div>
			<Pill href="/koncept/d/galeria">{C.cta.galleryAll}</Pill>
		</div>
		<ul class="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 md:grid-cols-3">
			{#each workPreview as photo (photo.src)}
				<li><WorkCard {photo} /></li>
			{/each}
		</ul>
	</section>

	<!-- Statement, after "What I do" -->
	<section class="{container} mt-24 pb-24 md:mt-40 md:pb-40">
		<p class="text-base text-muted-foreground">Prečo my</p>
		<h2
			class="mt-2 max-w-[18ch] text-[40px] leading-[1.05] font-medium tracking-[-0.04em] md:text-[64px]"
		>
			{C.approachHeading}
		</h2>
		<div class="mt-8"><FactList facts={C.facts} /></div>
		<div class="mt-8 flex flex-wrap gap-3">
			<Pill href="/koncept/d/o-nas">Viac o nás</Pill>
		</div>
	</section>
</main>
