<script lang="ts">
	import { KONCEPT_CONTENT as C } from '$lib/content/koncept';
	import KButton from './KButton.svelte';
</script>

<section class="bg-surface">
	<div
		class="mx-auto grid max-w-[1200px] gap-6 px-4 py-16 md:grid-cols-12 md:items-end md:gap-8 md:px-8 md:py-24"
	>
		<div class="md:col-span-7">
			<h2 class="text-[28px] leading-[1.15] font-bold tracking-[-0.015em] md:text-[40px]">
				{C.ctaBand.heading}
			</h2>
			<p class="mt-4 max-w-[65ch] text-base leading-relaxed text-muted-foreground md:text-lg">
				{C.ctaBand.text}
			</p>
		</div>
		<div class="flex flex-col gap-3 sm:flex-row md:col-span-5 md:justify-end">
			<KButton href={C.cta.href}>{C.cta.primary}</KButton>
			<KButton href={C.contact.phoneHref} variant="secondary">{C.contact.phone}</KButton>
		</div>
	</div>
</section>
