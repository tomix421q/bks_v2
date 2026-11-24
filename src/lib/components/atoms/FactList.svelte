<!--
	Facts in one glass card: a large counted-up value with a short label underneath.
	Columns follow the card's own width (container query), so it fits a full-width section
	as well as a half-width column.
-->
<script lang="ts">
	import type { Fact } from '$lib/content/site';
	import { reveal } from '$lib/attachments/reveal';
	import CountUp from './CountUp.svelte';
	import GlassCard from './GlassCard.svelte';

	let { facts }: { facts: Fact[] } = $props();
</script>

<GlassCard class="@container p-2">
	<dl class="grid grid-cols-2 @3xl:grid-cols-4">
		{#each facts as f, i (f.label)}
			<div
				{@attach reveal(i * 90)}
				class="flex flex-col-reverse justify-end gap-2 p-5 @3xl:p-7 @3xl:not-first:border-l @3xl:not-first:border-hairline"
			>
				<dt class="text-sm leading-normal text-muted-foreground">{f.label}</dt>
				<dd class="text-3xl font-medium tracking-[-0.03em] @3xl:text-4xl">
					<CountUp value={f.value} />
				</dd>
			</div>
		{/each}
	</dl>
</GlassCard>
