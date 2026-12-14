<!--
	Services as glass cards (concept Mramor): name and description, with the parameter as a large
	light figure at the foot of the card, the one detail that carries the craft. 1 column on
	mobile, 2 from `md`, 4 from `lg` with the first card twice as wide, so 7 services fill two even
	rows. Cards are revealed with a stagger and light up under the cursor (GlassCard).
-->
<script lang="ts">
	import type { Service } from '$lib/content/site';
	import { reveal } from '$lib/attachments/reveal';
	import { cn } from '$lib/utils';
	import GlassCard from './GlassCard.svelte';

	let { services }: { services: Service[] } = $props();
</script>

<ul class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
	{#each services as s, i (s.name)}
		<li {@attach reveal((i % 4) * 80)} class="flex first:md:col-span-2">
			<GlassCard interactive class="flex w-full flex-col p-5 md:p-7">
				<h3
					class={cn(
						'font-medium tracking-[-0.02em] transition-colors duration-300 group-hover/card:text-primary',
						i === 0 ? 'text-xl md:text-3xl' : 'text-xl'
					)}
				>
					{s.name}
				</h3>
				<p class="mt-2 max-w-[44ch] text-base leading-relaxed text-muted-foreground">
					{s.description}
				</p>
				{#if s.spec}
					<!-- Spacer keeps the figures of one row on the same line. -->
					<span aria-hidden="true" class="min-h-4 grow md:min-h-6"></span>
					<p class="border-t border-hairline pt-4 text-3xl text-figure text-primary">
						{s.spec}
					</p>
				{/if}
			</GlassCard>
		</li>
	{/each}
</ul>
