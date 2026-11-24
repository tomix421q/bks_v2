<!-- Concept B "Mozaika": the whole page is one grout grid; intro, facts and services are tiles between photos. -->
<script lang="ts">
	import { KONCEPT_CONTENT as C, type Fact, type Photo, type Service } from '$lib/content/koncept';
	import KButton from '../KButton.svelte';
	import PhotoTile from '../PhotoTile.svelte';

	type Tile =
		| { kind: 'intro' }
		| { kind: 'photo'; photo: Photo; cls?: string; position?: string }
		| { kind: 'fact'; fact: Fact }
		| { kind: 'servicesHead' }
		| { kind: 'service'; service: Service }
		| { kind: 'extras' }
		| { kind: 'cta' };

	const [p17, p18, p15, p23, p13, p22, p12, p3] = C.photos;
	const [s1, s2, s3, s4, s5, s6, s7] = C.services;
	const photo = (p: Photo, cls = '', position?: string): Tile => ({
		kind: 'photo',
		photo: p,
		cls,
		position
	});
	const service = (s: Service): Tile => ({ kind: 'service', service: s });

	// Order is tuned for 4-column auto-placement without holes (see each row comment).
	const TILES: Tile[] = [
		{ kind: 'intro' }, // r1 c1-2
		photo(p17, 'md:row-span-2', 'center 60%'), // r1-2 c3
		photo(p18), // r1 c4
		photo(p15), // r2 c1
		photo(p23), // r2 c2
		photo(p13), // r2 c4
		...C.facts.map((fact): Tile => ({ kind: 'fact', fact })), // r3
		{ kind: 'servicesHead' }, // r4 c1
		service(s1),
		service(s2),
		photo(p22, 'md:row-span-2'), // r4-5 c4
		service(s3),
		service(s4),
		service(s5), // r5
		photo(p12),
		service(s6),
		service(s7),
		{ kind: 'extras' }, // r6
		{ kind: 'cta' }, // r7 c1-3
		photo(p3) // r7 c4
	];

	const pad = 'p-6 md:p-8';
	const h3 = 'text-xl leading-[1.3] font-semibold tracking-[-0.005em] md:text-[22px]';
</script>

<svelte:head>
	<title>Koncept B · Mozaika · BKS Obkladačské práce</title>
</svelte:head>

<main class="bg-grout pt-28">
	<div
		class="grid grid-flow-dense grid-cols-2 gap-0.5 border-t-2 border-grout md:grid-cols-4 md:grid-rows-[repeat(2,minmax(clamp(240px,calc((100svh-7rem)/2),420px),auto))_auto] md:auto-rows-[minmax(240px,auto)]"
	>
		{#each TILES as tile, i (i)}
			{#if tile.kind === 'intro'}
				<section
					class="col-span-2 flex flex-col justify-end bg-background {pad} pt-12 md:p-12"
					aria-labelledby="intro-title"
				>
					<h1
						id="intro-title"
						class="max-w-[16ch] text-[40px] leading-[1.05] font-bold tracking-[-0.02em] md:text-[56px]"
					>
						{C.slogan}
					</h1>
					<p class="mt-4 max-w-[48ch] text-base leading-relaxed text-muted-foreground md:text-lg">
						{C.lead}
					</p>
					<div class="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
						<KButton href={C.cta.href}>{C.cta.primary}</KButton>
						<KButton href={C.contact.phoneHref} variant="secondary" class="md:hidden"
							>{C.cta.call}</KButton
						>
						<KButton href={C.cta.galleryHref} variant="link">{C.cta.gallery} →</KButton>
					</div>
				</section>
			{:else if tile.kind === 'photo'}
				<PhotoTile
					photo={tile.photo}
					class="aspect-[3/4] md:aspect-auto {tile.cls}"
					position={tile.position}
					eager={i < 6}
				/>
			{:else if tile.kind === 'fact'}
				<div class="flex flex-col justify-between gap-6 bg-surface {pad}">
					<p class="text-[36px] leading-none font-bold tracking-[-0.02em] md:text-[64px]">
						{tile.fact.value}
					</p>
					<p class="text-sm leading-normal text-muted-foreground md:text-base">
						{tile.fact.label}
					</p>
				</div>
			{:else if tile.kind === 'servicesHead'}
				<div class="col-span-2 flex flex-col justify-end bg-brand md:col-span-1 {pad}">
					<h2
						class="text-[28px] leading-[1.15] font-bold tracking-[-0.015em] text-primary-foreground md:text-[40px]"
					>
						{C.servicesHeading}
					</h2>
					<p class="mt-3 text-base leading-relaxed text-primary-foreground">{C.servicesLead}</p>
				</div>
			{:else if tile.kind === 'service'}
				<div class="col-span-2 flex flex-col justify-end bg-card md:col-span-1 {pad}">
					<p class="text-sm text-muted-foreground">{tile.service.spec}</p>
					<h3 class="mt-2 {h3}">{tile.service.name}</h3>
					<p class="mt-2 text-base leading-relaxed text-muted-foreground">{tile.service.text}</p>
				</div>
			{:else if tile.kind === 'extras'}
				<div class="col-span-2 flex flex-col justify-end bg-background md:col-span-1 {pad}">
					<h3 class={h3}>{C.extrasHeading}</h3>
					<ul class="mt-2 space-y-1 text-base leading-relaxed text-muted-foreground">
						{#each C.extras as e (e)}<li>{e}</li>{/each}
					</ul>
				</div>
			{:else if tile.kind === 'cta'}
				<section
					class="col-span-2 flex flex-col justify-end bg-background md:col-span-3 {pad} md:p-12"
				>
					<h2
						class="max-w-[22ch] text-[28px] leading-[1.15] font-bold tracking-[-0.015em] md:text-[40px]"
					>
						{C.ctaBand.heading}
					</h2>
					<p class="mt-4 max-w-[55ch] text-base leading-relaxed text-muted-foreground md:text-lg">
						{C.ctaBand.text}
					</p>
					<div class="mt-8 flex flex-col gap-3 sm:flex-row">
						<KButton href={C.cta.href}>{C.cta.primary}</KButton>
						<KButton href={C.contact.phoneHref} variant="secondary">{C.contact.phone}</KButton>
					</div>
				</section>
			{/if}
		{/each}
	</div>
</main>
