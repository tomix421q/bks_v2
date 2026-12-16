<!--
	Facts as one row of figures with hairlines between them (direction Lesk): no cards, no counting
	animation. On a phone a 2-column grid split by grout lines, like a small laid surface; one row
	from 900 px.
-->
<script lang="ts">
	import type { Fact } from '$lib/content/site';
	import { bindPrepositions } from '$lib/utils/prepositions';

	let { facts }: { facts: Fact[] } = $props();
</script>

<dl class="grid grid-cols-2 min-[900px]:auto-cols-fr min-[900px]:grid-flow-col">
	{#each facts as f (f.label)}
		<div
			class="flex flex-col-reverse justify-end gap-1.5 border-grout py-5 pr-4 odd:border-r even:pl-5 nth-[n+3]:border-t min-[900px]:border-0 min-[900px]:py-0 min-[900px]:not-first:border-l min-[900px]:not-first:pl-8 min-[900px]:nth-[n+3]:border-t-0"
		>
			<dt class="text-[0.9375rem] leading-snug text-muted-foreground md:text-base">
				{bindPrepositions(f.label)}
			</dt>
			<dd class="text-[clamp(1.75rem,4vw,2.5rem)] leading-none font-semibold tabular-nums">
				{f.value}
			</dd>
		</div>
	{/each}
</dl>
