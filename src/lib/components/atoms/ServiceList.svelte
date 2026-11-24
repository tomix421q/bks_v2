<!--
	Services as glass cards (concept Mramor): number, name, description and the parameter as a
	small chip. 1 column on mobile, 2 from `md`, 4 from `lg` with the first card twice as wide,
	so 7 services fill two even rows. Cards are revealed with a stagger and light up under the
	cursor (GlassCard).
-->
<script lang="ts">
	import type { Service } from '$lib/content/site';
	import { reveal } from '$lib/attachments/reveal';
	import GlassCard from './GlassCard.svelte';

	let { services }: { services: Service[] } = $props();
</script>

<ul class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
	{#each services as s, i (s.name)}
		<li {@attach reveal((i % 4) * 80)} class="flex first:md:col-span-2">
			<GlassCard interactive class="flex w-full flex-col p-6 md:p-7">
				<span aria-hidden="true" class="text-sm font-medium text-muted-foreground tabular-nums"
					>{String(i + 1).padStart(2, '0')}</span
				>
				<h3
					class="mt-8 text-xl font-medium tracking-[-0.02em] transition-colors duration-300 group-hover/card:text-primary {i ===
					0
						? 'md:text-2xl'
						: ''}"
				>
					{s.name}
				</h3>
				<p class="mt-2 text-base leading-relaxed text-muted-foreground">{s.description}</p>
				{#if s.spec}
					<!-- Spacer keeps the chips of one row on the same line. -->
					<span aria-hidden="true" class="min-h-6 grow"></span>
					<p
						class="self-start rounded-full border border-hairline px-3 py-1 text-sm font-medium tabular-nums"
					>
						{s.spec}
					</p>
				{/if}
			</GlassCard>
		</li>
	{/each}
</ul>
