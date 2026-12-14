<!--
	Facts as one row of figures with hairlines between them (direction Lesk): no cards, no counting
	animation. Two columns on a phone, one row from 900 px.
-->
<script lang="ts">
	import type { Fact } from '$lib/content/site';

	let { facts }: { facts: Fact[] } = $props();
</script>

<dl class="grid grid-cols-2 gap-y-8 min-[900px]:auto-cols-fr min-[900px]:grid-flow-col">
	{#each facts as f (f.label)}
		<div
			class="flex flex-col-reverse justify-end gap-1 pr-4 min-[900px]:not-first:border-l min-[900px]:not-first:border-grout min-[900px]:not-first:pl-8"
		>
			<dt class="text-sm text-muted-foreground">{f.label}</dt>
			<dd class="text-[clamp(1.75rem,4vw,2.5rem)] leading-none font-semibold tabular-nums">
				{f.value}
			</dd>
		</div>
	{/each}
</dl>
