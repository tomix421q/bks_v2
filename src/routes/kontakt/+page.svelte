<!-- src/routes/+page.svelte -->
<script lang="ts">
	import Button from '$lib/components/ui/button/button.svelte';
	import { viewport } from '$lib/utils/index';

	import { ArrowRight, CheckCircle2 } from '@lucide/svelte';

	const TILES = [
		{
			badge: '01 • Precíznosť',
			title: 'Veľkoformátové obklady a dlažby',
			desc: 'Špecializujeme sa na montáž formátov až do rozmerov 120×278 cm s minimálnou škárou a dokonalou rovinatosťou pomocou nivelačných systémov.',
			points: [
				'Presné rezanie na 45° uhol (Jolly)',
				'Veľkoformátový gres a keramika',
				'Nivelačné klipy a kliešte'
			],
			linkText: 'Pozrieť galériu kúpeľní',
			href: '/galeria'
		},
		{
			badge: '02 • Spoľahlivosť',
			title: 'Kompletné rekonštrukcie kúpeľní na kľúč',
			desc: 'Od osekania starého jadra, hydroizolácie a spádovania líniových žľabov až po finálne osadenie sanity.',
			points: [
				'Dvojzložková hydroizolácia Mapei',
				'Spádovanie sprchových kútov',
				'Precízne silikónovanie'
			],
			linkText: 'Naše služby a cenník',
			href: '/sluzby'
		},
		{
			badge: '03 • Vonkajšie realizácie',
			title: 'Terasy, balkóny a kamenné koberce',
			desc: 'Pokládka na rektifikované terče alebo drenážne potery, ktoré bez poškodenia odolávajú zime a mrazom.',
			points: ['Mrazuvzdorné postupy', 'Pokládka 2 cm dlažby na terče', 'Okapové profily a drenáž'],
			linkText: 'Nezáväzná cenová ponuka',
			href: '/kontakt'
		}
	];

	let visibleTiles = $state<Record<number, boolean>>({});
</script>

<div class="mx-auto max-w-6xl overflow-hidden px-4 py-16 sm:py-24">
	<!-- HERO BLOK: Zostáva vľavo -->
	<article class="cardNormalize">
		<span class="text-xs font-bold tracking-widest text-primary uppercase"
			>Kvalitné obkladačské práce</span
		>
		<h1 class="mt-2 text-3xl font-extrabold text-white sm:text-5xl">
			Dlažba a obklad s dôrazom na milimeter.
		</h1>
		<p class="mt-4 text-neutral-300">
			Čisté línie, presné jolly hrany a moderné kúpeľne, ktoré vydržia generácie.
		</p>
	</article>

	<!-- CIK-CAK DLAŽDICE -->
	<div class="flex flex-col gap-20 md:gap-32">
		{#each TILES as tile, i (tile.href)}
			{@const isRight = i % 2 === 0}
			{@const isVisible = visibleTiles[i]}

			<div class="flex w-full {isRight ? 'justify-end' : 'justify-start'}">
				<article
					use:viewport
					onenterViewport={() => {
						visibleTiles[i] = true;
					}}
					class="cardNormalize2
                 {isVisible
						? isRight
							? 'animate-in duration-700 ease-out fill-mode-both fade-in slide-in-from-right-24'
							: 'animate-in duration-700 ease-out fill-mode-both fade-in slide-in-from-left-24'
						: 'opacity-0'}"
				>
					<!-- Číslo a štítok v rohu dlaždice -->
					<div
						class="absolute -top-3 left-8 rounded-full bg-primary/20 px-3 py-1 text-xs font-semibold text-primary ring-1 ring-primary/40 backdrop-blur-md"
					>
						{tile.badge}
					</div>

					<h2 class="mt-2 text-2xl font-bold text-white sm:text-3xl">
						{tile.title}
					</h2>

					<p class="mt-4 leading-relaxed text-neutral-300">
						{tile.desc}
					</p>

					<ul class="my-6 space-y-2 text-sm text-neutral-200">
						{#each tile.points as point (point)}
							<li class="flex items-center gap-2">
								<CheckCircle2 class="size-4 shrink-0 text-primary" />
								<span>{point}</span>
							</li>
						{/each}
					</ul>

					<div class="pt-2">
						<Button
							href={tile.href}
							variant="outline"
							class="group rounded-xl border-white/20 bg-white/5 text-white hover:border-primary hover:bg-primary/20"
						>
							<span>{tile.linkText}</span>
							<ArrowRight
								class="ml-2 size-4 transition-transform duration-200 group-hover:translate-x-1"
							/>
						</Button>
					</div>
				</article>
			</div>
		{/each}
	</div>
</div>
