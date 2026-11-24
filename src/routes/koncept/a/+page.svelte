<!-- Concept A "Showroom": full-bleed hero photo, solid dark sections, grout grid. -->
<script lang="ts">
	import { KONCEPT_CONTENT as C } from '$lib/content/koncept';
	import { cn } from '$lib/utils';
	import CtaBand from '../CtaBand.svelte';
	import KButton from '../KButton.svelte';
	import PhotoTile from '../PhotoTile.svelte';
	import SectionHeading from '../SectionHeading.svelte';

	const hero = C.photos[2];
	const workPhotos = C.photos;
	const detailPhoto = C.photos[1];

	function workTileClass(i: number) {
		if (i === 0) return 'col-span-2 aspect-[4/3] md:row-span-2 md:aspect-auto';
		if (i === workPhotos.length - 1) return 'col-span-2 aspect-[3/2] md:aspect-auto';
		return 'aspect-[3/4]';
	}
</script>

<svelte:head>
	<title>Koncept A · Showroom · BKS Obkladačské práce</title>
</svelte:head>

<main>
	<!-- Hero -->
	<section class="relative md:h-[min(88svh,820px)]">
		<div class="relative h-[56svh] overflow-hidden md:absolute md:inset-0 md:h-full">
			<img
				src={hero.src}
				alt={hero.alt}
				fetchpriority="high"
				class="size-full object-cover"
				style="object-position: center 62%"
			/>
			<div
				class="absolute inset-x-0 bottom-0 hidden h-2/3 bg-linear-to-t from-background via-background/75 to-transparent md:block"
			></div>
		</div>
		<div
			class="relative mx-auto max-w-[1200px] px-4 pt-8 md:absolute md:inset-x-0 md:bottom-0 md:px-8 md:pb-16"
		>
			<h1
				class="max-w-[16ch] text-[40px] leading-[1.05] font-bold tracking-[-0.02em] md:text-[72px]"
			>
				{C.slogan}
			</h1>
			<p class="mt-4 max-w-[52ch] text-base leading-relaxed text-muted-foreground md:text-lg">
				{C.lead}
			</p>
			<div class="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
				<KButton href={C.cta.href}>{C.cta.primary}</KButton>
				<KButton href={C.contact.phoneHref} variant="secondary" class="md:hidden"
					>{C.cta.call}</KButton
				>
				<KButton href={C.cta.galleryHref} variant="link">{C.cta.gallery} →</KButton>
			</div>
		</div>
	</section>

	<!-- Facts -->
	<section aria-label="Prečo my" class="mt-16 border-y border-grout md:mt-0">
		<dl class="mx-auto grid max-w-[1200px] grid-cols-2 gap-0.5 bg-grout md:grid-cols-4">
			{#each C.facts as fact (fact.label)}
				<div class="flex flex-col-reverse justify-end gap-2 bg-background p-6 md:p-8">
					<dt class="text-sm leading-normal text-muted-foreground md:text-base">{fact.label}</dt>
					<dd class="text-[32px] leading-none font-bold tracking-[-0.02em] md:text-[48px]">
						{fact.value}
					</dd>
				</div>
			{/each}
		</dl>
	</section>

	<!-- Work preview -->
	<section class="mx-auto max-w-[1200px] px-4 py-16 md:px-8 md:py-32">
		<SectionHeading
			title={C.workHeading}
			lead={C.workLead}
			link={{ href: C.cta.galleryHref, label: C.cta.galleryAll }}
		/>
		<div class="mt-6 grid grid-cols-2 gap-0.5 bg-grout md:mt-8 md:grid-cols-4">
			{#each workPhotos as photo, i (photo.src)}
				<PhotoTile {photo} class={workTileClass(i)} />
			{/each}
		</div>
	</section>

	<!-- Services -->
	<section class="bg-surface">
		<div
			class="mx-auto grid max-w-[1200px] gap-6 px-4 py-16 md:grid-cols-12 md:gap-8 md:px-8 md:py-32"
		>
			<SectionHeading
				title={C.servicesHeading}
				lead={C.servicesLead}
				class="self-start md:sticky md:top-32 md:col-span-4"
			/>
			<ul class="grid gap-0.5 bg-grout sm:grid-cols-2 md:col-span-8">
				{#each C.services as s (s.name)}
					<li class="bg-card p-6 md:p-8">
						<h3 class="text-xl leading-[1.3] font-semibold tracking-[-0.005em] md:text-[22px]">
							{s.name}
						</h3>
						<p class="mt-2 text-base leading-relaxed text-muted-foreground">{s.text}</p>
					</li>
				{/each}
				<li class="bg-background p-6 md:p-8">
					<h3 class="text-xl leading-[1.3] font-semibold md:text-[22px]">{C.extrasHeading}</h3>
					<ul class="mt-2 space-y-1 text-base leading-relaxed text-muted-foreground">
						{#each C.extras as e (e)}<li>{e}</li>{/each}
					</ul>
				</li>
			</ul>
		</div>
	</section>

	<!-- Approach -->
	<section
		class="mx-auto grid max-w-[1200px] items-center gap-8 px-4 py-16 md:grid-cols-12 md:px-8 md:py-32"
	>
		<div class="md:col-span-5">
			<h2 class="text-[28px] leading-[1.15] font-bold tracking-[-0.015em] md:text-[40px]">
				{C.approachHeading}
			</h2>
			{#each C.approach as p (p)}
				<p class="mt-4 max-w-[65ch] text-base leading-relaxed text-muted-foreground md:text-lg">
					{p}
				</p>
			{/each}
		</div>
		<PhotoTile
			photo={detailPhoto}
			class={cn('aspect-[4/5] md:col-span-6 md:col-start-7')}
			position="center 40%"
		/>
	</section>

	<CtaBand />
</main>
