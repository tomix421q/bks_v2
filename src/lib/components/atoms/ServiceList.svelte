<!--
	Services as rows with hairlines (direction Lesk, spec § 5.2). Phone: name and parameter share a
	line, the description sits below. From 900 px: three columns (name, description, parameter in
	brand blue). No cards, no glass, no motion.
-->
<script lang="ts">
	import type { Service } from '$lib/content/site';

	let { services }: { services: Service[] } = $props();
</script>

<ul class="rows">
	{#each services as s (s.name)}
		<li>
			<h3 class="name">{s.name}</h3>
			{#if s.spec}<p class="spec">{s.spec}</p>{/if}
			<p class="text">{s.description}</p>
		</li>
	{/each}
</ul>

<style>
	.rows {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	li {
		display: grid;
		grid-template-columns: 1fr auto;
		gap: 0.3rem 1rem;
		padding-block: 1.1rem;
		border-bottom: 1px solid var(--grout);
	}
	li:last-child {
		border-bottom: 0;
	}
	.name {
		font-size: 1.0625rem;
		font-weight: 650;
	}
	.spec {
		color: var(--brand);
		font-size: 0.9375rem;
		font-variant-numeric: tabular-nums;
		font-weight: 600;
		text-align: right;
	}
	.text {
		grid-column: 1 / -1;
		max-width: 34rem;
		color: var(--muted-foreground);
		line-height: 1.55;
	}
	@media (min-width: 900px) {
		li {
			grid-template-columns: 1.1fr 1.4fr 0.8fr;
			align-items: baseline;
			padding-block: 1.6rem;
		}
		.name {
			font-size: 1.25rem;
		}
		.text {
			grid-column: 2;
			grid-row: 1;
		}
		.spec {
			grid-column: 3;
			font-size: 1.125rem;
		}
	}
</style>
