<!-- src/routes/+page.svelte -->
<script lang="ts">
	import Button from '$lib/components/ui/button/button.svelte';
	import { viewport } from '$lib/utils/index';
	import { HOME_CONF } from '$lib/utils/textsPaterns';
	import { Pickaxe } from '@lucide/svelte';

	let isCard3Visible = $state(false);
	let isCard4Visible = $state(false);
	let isCard5Visible = $state(false);
	let isCard6Visible = $state(false);
</script>

<main class="mx-auto flex max-w-6xl flex-col gap-16 px-4 py-16 sm:py-24 md:gap-32">
	<section class="flex justify-start">
		<article class="cardNormalizeLeft mb-6">
			<span class="text-xs font-bold tracking-widest text-chart-3 uppercase"
				>{HOME_CONF.card_1.badge}</span
			>
			<h1
				class="mt-2 bg-linear-to-r from-primary via-primary/80 to-primary/20 bg-clip-text text-3xl font-extrabold text-transparent sm:text-9xl"
			>
				{HOME_CONF.card_1.title}
			</h1>
			<p class="mt-4 flex flex-col gap-2 text-xl text-secondary">
				{#each HOME_CONF.card_1.points as item, index (index)}
					<span
						class="animate-in delay-[{index}] duration-1000 ease-linear fill-mode-backwards slide-in-from-right-10 fade-in"
						style="animation-delay: {index * 150}ms;">{item}</span
					>
				{/each}
			</p>
		</article>
	</section>

	<section class="flex justify-end">
		<article class="cardNormalizeRight mb-12">
			<span class="text-xs font-bold tracking-widest text-chart-3 uppercase"
				>{HOME_CONF.card_2.badge}</span
			>
			<h1 class="mt-3 mb-4 text-3xl font-extrabold sm:text-4xl">
				{HOME_CONF.card_2.title}
			</h1>
			<div class="mt-4 flex justify-end">
				<Button
					href={HOME_CONF.card_2.href}
					variant="outline"
					class="group rounded-xl border-white/20 bg-white/5 text-lg text-white hover:border-primary hover:bg-primary/20"
				>
					<span>{HOME_CONF.card_2.linkText}</span>
					<Pickaxe
						class="ml-2 size-5 stroke-chart-3 transition-transform duration-200 group-hover:translate-x-1"
					/>
				</Button>
			</div>
		</article>
	</section>

	<section
		class="flex justify-start"
		use:viewport
		onenterViewport={() => {
			isCard3Visible = true;
		}}
	>
		<article
			class="mb-12 rounded-3xl border border-white/10 bg-black/50 p-8 shadow-2xl backdrop-blur-md transition-all duration-1000 {isCard3Visible
				? 'animate-in! duration-700 fill-mode-both fade-in slide-in-from-left-16'
				: 'opacity-0'}"
		>
			<span
				class="text-xs font-bold tracking-widest text-chart-3 uppercase transition-all duration-700"
				>{HOME_CONF.card_3.badge}</span
			>
			<h1 class="mt-3 mb-4 text-3xl font-extrabold sm:text-4xl">
				{HOME_CONF.card_3.title}
			</h1>
			<p class="mt-4 flex flex-col gap-2 text-lg text-secondary">
				{#each HOME_CONF.card_3.points as item, index (index)}
					<span
						class="animate-in delay-[{index}] duration-1000 ease-linear fill-mode-backwards slide-in-from-right-10 fade-in"
						style="animation-delay: {index * 150}ms;">{item}</span
					>
				{/each}
			</p>
		</article>
	</section>

	<section
		class="flex justify-end"
		use:viewport
		onenterViewport={() => {
			isCard4Visible = true;
		}}
	>
		<article
			class="mb-12 w-xl rounded-3xl border border-white/10 bg-black/50 p-8 shadow-2xl backdrop-blur-md transition-all duration-1000 {isCard4Visible
				? 'animate-in! duration-700 fill-mode-both fade-in slide-in-from-right-16'
				: 'opacity-0'}"
		>
			<span
				class="text-xs font-bold tracking-widest text-chart-3 uppercase transition-all duration-700"
				>{HOME_CONF.card_4.badge}</span
			>
			<h1 class="mt-3 mb-4 text-3xl font-extrabold sm:text-4xl">
				{HOME_CONF.card_4.title}
			</h1>
			<p class="mt-4 flex flex-col gap-2 text-lg text-secondary">
				{#each HOME_CONF.card_4.points as item, index (index)}
					<span
						class="animate-in delay-[{index}] duration-1000 ease-linear fill-mode-backwards slide-in-from-right-10 fade-in"
						style="animation-delay: {index * 150}ms;">{item}</span
					>
				{/each}
			</p>
		</article>
	</section>

	<section
		class="flex justify-start"
		use:viewport
		onenterViewport={() => {
			isCard5Visible = true;
		}}
	>
		<article
			class="mb-12 w-xl rounded-3xl border border-white/10 bg-black/50 p-8 shadow-2xl backdrop-blur-md transition-all duration-1000 {isCard5Visible
				? 'animate-in! duration-700 fill-mode-both fade-in slide-in-from-right-16'
				: 'opacity-0'}"
		>
			<span
				class="text-xs font-bold tracking-widest text-chart-3 uppercase transition-all duration-700"
				>{HOME_CONF.card_5.badge}</span
			>
			<h1 class="mt-3 mb-4 text-3xl font-extrabold sm:text-4xl">
				{HOME_CONF.card_5.title}
			</h1>
			<p class="mt-4 flex flex-col gap-2 text-lg text-secondary">
				{#each HOME_CONF.card_5.points as item, index (index)}
					<span
						class="animate-in delay-[{index}] duration-1000 ease-linear fill-mode-backwards slide-in-from-right-10 fade-in"
						style="animation-delay: {index * 150}ms;">{item}</span
					>
				{/each}
			</p>
		</article>
	</section>

	<section
		class="flex justify-end"
		use:viewport
		onenterViewport={() => {
			isCard6Visible = true;
		}}
	>
		<article
			class="mb-12 w-xl rounded-3xl border border-white/10 bg-black/50 p-8 shadow-2xl backdrop-blur-md transition-all duration-1000 {isCard6Visible
				? 'animate-in! duration-700 fill-mode-both fade-in slide-in-from-right-16'
				: 'opacity-0'}"
		>
			<span
				class="text-xs font-bold tracking-widest text-chart-3 uppercase transition-all duration-700"
				>{HOME_CONF.card_6.badge}</span
			>
			<h1 class="mt-3 mb-4 text-3xl font-extrabold sm:text-4xl">
				{HOME_CONF.card_6.title}
			</h1>
			<p class="mt-4 flex flex-col gap-2 text-lg text-secondary">
				{#each HOME_CONF.card_6.points as item, index (index)}
					<span
						class="animate-in delay-[{index}] duration-1000 ease-linear fill-mode-backwards slide-in-from-right-10 fade-in"
						style="animation-delay: {index * 150}ms;">{item}</span
					>
				{/each}
			</p>
		</article>
	</section>
</main>
