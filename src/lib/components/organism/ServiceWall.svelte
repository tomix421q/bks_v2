<!--
	Services as a wall of tiles in different formats (home page, direction Lesk). The first service
	is a sharp photo tile, the others are stone tiles in the grout; every tile has the same text
	order (parameter, name, description). Phone: one column; from 700 px two columns with the photo
	tile across; from 1024 px four columns laid out by `serviceWall`. Tiles are laid from the corner
	as they scroll in, like the photo wall (only with motion allowed).
-->
<script lang="ts">
	import { SERVICES_PHOTO, type Service } from '$lib/content/site';
	import { serviceWall } from '$lib/utils/serviceWall';

	let { services }: { services: Service[] } = $props();

	const wall = $derived(serviceWall(services.length));
</script>

<ul class="wall">
	{#each services as s, i (s.name)}
		{@const lead = i === 0}
		{@const tile = wall.tiles[i - 1]}
		<li
			class:lead
			class:odd-last={!lead && i === services.length - 1 && services.length % 2 === 0}
			style:--cols={lead ? wall.lead.cols : tile.span}
			style:--rows={lead ? wall.lead.rows : 1}
			style:--dc={lead ? 0 : tile.col}
		>
			{#if lead}
				<img
					src={SERVICES_PHOTO.src}
					alt={SERVICES_PHOTO.alt}
					width={SERVICES_PHOTO.width}
					height={SERVICES_PHOTO.height}
					loading="lazy"
					style:object-position={SERVICES_PHOTO.position}
				/>
			{/if}
			<div class="body">
				<h3>{s.name}</h3>
				{#if s.spec}<p class="spec">{s.spec}</p>{/if}
				<p class="text">{s.description}</p>
			</div>
		</li>
	{/each}
</ul>

<style>
	.wall {
		display: grid;
		gap: 3px;
		list-style: none;
		margin: 0;
		padding: 0;
	}
	li {
		--c: 0;
		position: relative;
		display: flex;
		flex-direction: column;
		overflow: hidden;
		isolation: isolate;
		background: var(--surface);
	}
	.body {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
		padding: clamp(1.25rem, 2.5vw, 1.75rem);
	}
	h3 {
		font-size: 1.1875rem;
		font-weight: 650;
		line-height: 1.3;
	}
	/* The parameter reads first; the h3 stays first in the DOM for screen readers. */
	.spec {
		order: -1;
		color: var(--brand);
		font-size: 0.9375rem;
		font-variant-numeric: tabular-nums;
		font-weight: 600;
	}
	.text {
		max-width: 34rem;
		color: var(--muted-foreground);
		line-height: 1.55;
	}

	/* Photo tile: the photo sharp, a dark wash from the bottom only under the text. */
	.lead {
		justify-content: flex-end;
		aspect-ratio: 4 / 5;
		color: var(--primary-foreground);
	}
	.lead img {
		position: absolute;
		inset: 0;
		z-index: -2;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.lead::before {
		content: '';
		position: absolute;
		inset: 0;
		z-index: -1;
		background: linear-gradient(
			to top,
			color-mix(in oklch, var(--foreground) 78%, transparent) 0%,
			color-mix(in oklch, var(--foreground) 35%, transparent) 40%,
			transparent 65%
		);
	}
	.lead h3 {
		font-size: clamp(1.375rem, 1.2rem + 0.6vw, 1.75rem);
	}
	.lead .spec {
		color: var(--champagne);
	}
	.lead .text {
		color: color-mix(in oklch, var(--primary-foreground) 88%, transparent);
	}

	@media (min-width: 700px) {
		.wall {
			grid-template-columns: 1fr 1fr;
		}
		li {
			min-height: 11rem;
		}
		.lead {
			grid-column: 1 / -1;
			aspect-ratio: 16 / 9;
		}
		/* With the photo tile across, an even count leaves the last tile alone in its row. */
		.odd-last {
			grid-column: 1 / -1;
		}
	}
	@media (min-width: 1024px) {
		.wall {
			grid-template-columns: repeat(4, 1fr);
			grid-auto-rows: minmax(12rem, auto);
		}
		li,
		.lead,
		.odd-last {
			--c: var(--dc);
			grid-column: span var(--cols);
			grid-row: span var(--rows);
		}
		.lead {
			aspect-ratio: auto;
		}
	}

	/* Laid from the corner as it scrolls in, each column a little later; the photo settles. */
	@media (prefers-reduced-motion: no-preference) {
		@supports (animation-timeline: view()) {
			li {
				animation: tile-lay linear both;
				animation-timeline: view();
				animation-range: entry calc(var(--c) * 8%) entry calc(70% + var(--c) * 8%);
			}
			.lead img {
				animation: tile-settle linear both;
				animation-timeline: view();
				animation-range: entry 0% cover 45%;
			}
		}
	}
</style>
