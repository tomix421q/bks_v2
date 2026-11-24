<!-- Compact service list with divider lines: name, description, parameter on the right. -->
<script lang="ts">
	import type { Service } from '$lib/content/site';

	let { services }: { services: Service[] } = $props();
</script>

<ul class="border-t border-grout">
	{#each services as s (s.name)}
		<li
			class="grid gap-1 border-b border-grout py-3 text-base md:grid-cols-12 md:items-baseline md:gap-8"
		>
			<h3 class="font-medium md:col-span-4">{s.name}</h3>
			<p class="text-muted-foreground md:col-span-6">{s.text}</p>
			<p class="text-muted-foreground tabular-nums md:col-span-2 md:text-right">{s.spec}</p>
		</li>
	{/each}
</ul>
