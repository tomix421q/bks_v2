<!-- Small facts: a value with a short label underneath. -->
<script lang="ts">
	import type { Fact } from '$lib/content/site';
	import { reveal } from '$lib/attachments/reveal';

	let { facts }: { facts: Fact[] } = $props();
</script>

<dl class="grid max-w-3xl grid-cols-2 gap-x-8 gap-y-6 md:grid-cols-4">
	{#each facts as f, i (f.label)}
		<div {@attach reveal(i * 80)} class="flex flex-col-reverse justify-end gap-1">
			<dt class="text-sm leading-normal text-muted-foreground">{f.label}</dt>
			<dd class="text-2xl font-medium tracking-[-0.02em] tabular-nums">{f.value}</dd>
		</div>
	{/each}
</dl>
