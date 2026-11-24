<!-- Concept C "Technický list": typography and facts first, photos as captioned evidence. -->
<script lang="ts">
	import { KONCEPT_CONTENT as C } from '$lib/content/koncept';
	import CtaBand from '../CtaBand.svelte';
	import KButton from '../KButton.svelte';
	import PhotoTile from '../PhotoTile.svelte';
	import SectionHeading from '../SectionHeading.svelte';

	const heroPhoto = C.photos[3];
	const container = 'mx-auto max-w-[1200px] px-4 md:px-8';
</script>

<svelte:head>
	<title>Koncept C · Technický list · BKS Obkladačské práce</title>
</svelte:head>

<main>
	<!-- Hero -->
	<section class="{container} grid gap-8 pt-32 pb-16 md:grid-cols-12 md:pt-40 md:pb-24">
		<div class="flex flex-col justify-end md:col-span-7">
			<h1
				class="max-w-[14ch] text-[40px] leading-[1.05] font-bold tracking-[-0.02em] md:text-[72px]"
			>
				{C.slogan}
			</h1>
			<p class="mt-6 max-w-[52ch] text-base leading-relaxed text-muted-foreground md:text-lg">
				{C.lead}
			</p>
			<div class="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
				<KButton href={C.cta.href}>{C.cta.primary}</KButton>
				<KButton href={C.contact.phoneHref} variant="secondary" class="md:hidden"
					>{C.cta.call}</KButton
				>
				<KButton href={C.contact.phoneHref} variant="link" class="hidden md:inline-flex"
					>{C.contact.phone}</KButton
				>
			</div>
		</div>
		<figure class="md:col-span-4 md:col-start-9">
			<PhotoTile photo={heroPhoto} class="aspect-[3/4]" eager />
			<figcaption class="mt-3 text-sm leading-normal text-muted-foreground">
				{heroPhoto.alt}
			</figcaption>
		</figure>
	</section>

	<!-- Facts as a spec sheet -->
	<section aria-label="Prečo my" class={container}>
		<dl class="grid grid-cols-2 border-t border-grout md:grid-cols-4">
			{#each C.facts as fact (fact.label)}
				<div
					class="flex flex-col-reverse justify-end gap-3 border-b border-grout py-6 pr-4 md:border-b-0 md:py-8"
				>
					<dt class="text-sm leading-normal text-muted-foreground md:text-base">{fact.label}</dt>
					<dd
						class="text-[36px] leading-none font-bold tracking-[-0.02em] tabular-nums md:text-[56px]"
					>
						{fact.value}
					</dd>
				</div>
			{/each}
		</dl>
	</section>

	<!-- Services as a technical table -->
	<section class="{container} py-16 md:py-32">
		<SectionHeading title={C.servicesHeading} lead={C.servicesLead} />
		<ul class="mt-6 border-t border-grout md:mt-8">
			{#each C.services as s (s.name)}
				<li
					class="grid gap-x-8 gap-y-2 border-b border-grout py-6 md:grid-cols-12 md:items-baseline"
				>
					<h3
						class="text-xl leading-[1.3] font-semibold tracking-[-0.005em] md:col-span-4 md:text-[22px]"
					>
						{s.name}
					</h3>
					<p class="text-base leading-relaxed text-muted-foreground md:col-span-5 md:text-lg">
						{s.text}
					</p>
					<p
						class="text-base font-semibold text-primary tabular-nums md:col-span-3 md:text-right md:text-lg"
					>
						{s.spec}
					</p>
				</li>
			{/each}
		</ul>
		<div class="mt-8 grid gap-2 md:grid-cols-12 md:gap-8">
			<h3 class="text-xl leading-[1.3] font-semibold md:col-span-4 md:text-[22px]">
				{C.extrasHeading}
			</h3>
			<ul
				class="grid gap-x-8 gap-y-1 text-base leading-relaxed text-muted-foreground sm:grid-cols-2 md:col-span-8 md:text-lg"
			>
				{#each C.extras as e (e)}<li>{e}</li>{/each}
			</ul>
		</div>
	</section>

	<!-- Work as captioned evidence -->
	<section class="bg-surface">
		<div class="{container} py-16 md:py-32">
			<SectionHeading
				title={C.workHeading}
				lead={C.workLead}
				link={{ href: C.cta.galleryHref, label: C.cta.galleryAll }}
			/>
			<ul class="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 md:mt-8 md:grid-cols-4 md:gap-x-8">
				{#each C.photos as photo (photo.src)}
					<li>
						<figure>
							<PhotoTile {photo} class="aspect-[3/4]" />
							<figcaption class="mt-3 line-clamp-2 text-sm leading-normal text-muted-foreground">
								{photo.alt}
							</figcaption>
						</figure>
					</li>
				{/each}
			</ul>
		</div>
	</section>

	<!-- Process -->
	<section class="{container} py-16 md:py-32">
		<SectionHeading title="Ako to prebieha" />
		<ol class="mt-6 grid gap-x-8 sm:grid-cols-2 md:mt-8 md:grid-cols-4">
			{#each C.process as step, i (step.title)}
				<li class="border-t-2 py-6 {i === 0 ? 'border-brand' : 'border-grout'}">
					<h3 class="text-xl leading-[1.3] font-semibold md:text-[22px]">{step.title}</h3>
					<p class="mt-2 text-base leading-relaxed text-muted-foreground">{step.text}</p>
				</li>
			{/each}
		</ol>
	</section>

	<CtaBand />
</main>
