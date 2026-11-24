<!-- Compact service list with divider lines: name, description, parameter on the right. -->
<script lang="ts">
	import type { Service } from '$lib/content/site';
	import { reveal } from '$lib/attachments/reveal';

	let { services }: { services: Service[] } = $props();
</script>

<ul class="border-t border-grout">
	{#each services as s, i (s.name)}
		<li
			{@attach reveal(i * 60)}
			class="group grid gap-1 border-b border-grout py-3 text-base md:grid-cols-12 md:items-baseline md:gap-8"
		>
			<!-- Hover: the name slides a little to the right and brightens to the accent. -->
			<h3
				class="font-medium transition-[color,translate] duration-[450ms] ease-(--ease-out-expo) group-hover:text-primary motion-safe:group-hover:translate-x-1 md:col-span-4"
			>
				{s.name}
			</h3>
			<p class="text-muted-foreground md:col-span-6">{s.description}</p>
			{#if s.spec}
				<p class="text-muted-foreground tabular-nums md:col-span-2 md:text-right">{s.spec}</p>
			{/if}
		</li>
	{/each}
</ul>
