<!--
	TEMPORARY demo: variants of the home "Čo robíme" section. E and F follow the independent
	critique (sharp photos only where a true one exists, no blur); B and C stay for comparison.
	Not linked, noindex. Delete once a variant is chosen.
-->
<script lang="ts">
	import SectionHeader from '$lib/components/atoms/SectionHeader.svelte';

	let { data } = $props();
	const services = $derived(data.content.services);

	// E, F: only photos that truly show the service, with a crop on the telling detail.
	// Exterior, masonry and fireplace have no true photo yet, so they stay stone.
	const TRUE_PHOTO: Record<number, { src: string; pos: string }> = {
		0: { src: '/koncept/3.webp', pos: '40% 45%' },
		1: { src: '/koncept/15.webp', pos: '50% 70%' },
		2: { src: '/koncept/18.webp', pos: '38% 40%' },
		4: { src: '/koncept/13.webp', pos: '50% 78%' }
	};

	// B, C: the first-round mapping (some photos stand in for services they do not show).
	const PHOTO = ['3', '15', '18', '22', '13', '12', '17'];
	const photo = (i: number) => `/koncept/${PHOTO[i % PHOTO.length]}.webp`;
</script>

<svelte:head>
	<title>Demo: Čo robíme</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<!-- E: the parameter set large in Bodoni carries the strip; a sharp photo only where a true one exists -->
<section class="web-container">
	<div class="web-section">
		<p class="label">
			Variant E · Parameter ako typografia, ostrý detail tam, kde je pravdivá fotka
		</p>
		<SectionHeader title="Čo robíme" class="mb-[clamp(1.25rem,4vw,3rem)]" />
		<ul class="e">
			{#each services as s, i (s.name)}
				{@const p = TRUE_PHOTO[i]}
				<li class:has-photo={p}>
					<div class="body">
						<h3>{s.name}</h3>
						{#if s.spec}<p class="spec">{s.spec}</p>{/if}
						<p class="text">{s.description}</p>
					</div>
					{#if p}
						<img src={p.src} alt="" loading="lazy" style:object-position={p.pos} />
					{/if}
				</li>
			{/each}
		</ul>
	</div>
</section>

<!-- F: a wall of tiles in different formats; the first service is a large sharp photo tile -->
<section class="web-container">
	<div class="web-section">
		<p class="label">Variant F · Stena z rôznych formátov, jedna veľká ostrá fotka</p>
		<SectionHeader title="Čo robíme" class="mb-[clamp(1.25rem,4vw,3rem)]" />
		<ul class="f">
			{#each services as s, i (s.name)}
				<li class={i === 0 ? 'hero' : i % 3 === 1 ? 'wide' : ''}>
					{#if i === 0}
						<img src="/koncept/3.webp" alt="" loading="lazy" style:object-position="40% 45%" />
					{/if}
					<div class="body">
						{#if s.spec}<p class="spec">{s.spec}</p>{/if}
						<h3>{s.name}</h3>
						<p class="text">{s.description}</p>
					</div>
				</li>
			{/each}
		</ul>
	</div>
</section>

<!-- B (round 2): one blurred photo behind the whole section, the photo shows in the joints -->
<section class="web-container">
	<div class="web-section">
		<p class="label">Variant B (pôvodný) · Stena, jedna fotka presvitá škárami</p>
		<SectionHeader title="Čo robíme" class="mb-[clamp(1.25rem,4vw,3rem)]" />
		<div class="b">
			<img class="bg" src="/koncept/23.webp" alt="" aria-hidden="true" loading="lazy" />
			<ul>
				{#each services as s (s.name)}
					<li>
						<h3>{s.name}</h3>
						<p class="text">{s.description}</p>
						{#if s.spec}<p class="spec">{s.spec}</p>{/if}
					</li>
				{/each}
			</ul>
		</div>
	</div>
</section>

<!-- C (round 2): text on stone, blurred photo on the right, sharpens on hover -->
<section class="web-container">
	<div class="web-section">
		<p class="label">Variant C (pôvodný) · Pás s rozmazanou fotkou vpravo</p>
		<SectionHeader title="Čo robíme" class="mb-[clamp(1.25rem,4vw,3rem)]" />
		<ul class="c">
			{#each services as s, i (s.name)}
				<li>
					<img src={photo(i)} alt="" aria-hidden="true" loading="lazy" />
					<div class="body">
						<h3>{s.name}</h3>
						<p class="text">{s.description}</p>
						{#if s.spec}<p class="spec">{s.spec}</p>{/if}
					</div>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.label {
		margin-bottom: 1rem;
		color: var(--muted-foreground);
		font-size: 0.875rem;
	}
	ul {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	h3 {
		font-size: 1.125rem;
		font-weight: 650;
	}
	.text {
		max-width: 34rem;
		color: var(--muted-foreground);
		line-height: 1.55;
	}
	.spec {
		color: var(--brand);
		font-variant-numeric: tabular-nums;
		font-weight: 600;
	}

	/* ---------- E ---------- */
	.e {
		display: grid;
		gap: 2px;
		background: var(--grout);
	}
	.e li {
		display: grid;
		background: var(--background);
	}
	.e .body {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
		padding-block: clamp(1.75rem, 4vw, 3rem);
	}
	/* The parameter reads first, the h3 stays first in the DOM for screen readers. */
	.e .spec {
		order: -1;
		margin-bottom: 0.35rem;
		font-family: var(--font-display);
		font-size: clamp(2.25rem, 1.6rem + 2.6vw, 3.75rem);
		font-weight: 600;
		font-variation-settings: 'opsz' 28;
		line-height: 1.02;
		letter-spacing: -0.01em;
	}
	.e h3 {
		font-size: 1.25rem;
	}
	.e img {
		display: block;
		width: 100%;
		aspect-ratio: 16 / 9;
		object-fit: cover;
		margin-bottom: clamp(1.75rem, 4vw, 3rem);
	}
	@media (min-width: 900px) {
		.e li {
			grid-template-columns: repeat(12, 1fr);
			column-gap: clamp(1.5rem, 3vw, 3rem);
			align-items: center;
		}
		.e .body {
			grid-column: 1 / 6;
		}
		.e li:not(.has-photo) .body {
			grid-column: 1 / 9;
			display: grid;
			grid-template-columns: 1fr 1.3fr;
			column-gap: clamp(1.5rem, 3vw, 3rem);
			align-items: baseline;
		}
		.e li:not(.has-photo) .spec {
			grid-row: 1 / 3;
		}
		.e img {
			grid-column: 7 / 13;
			aspect-ratio: 2 / 1;
			margin-block: clamp(1.25rem, 2vw, 2rem);
		}
		/* Every other photo strip swaps sides. */
		.e li.has-photo:nth-child(even) .body {
			grid-column: 8 / 13;
			grid-row: 1;
		}
		.e li.has-photo:nth-child(even) img {
			grid-column: 1 / 7;
			grid-row: 1;
		}
	}

	/* ---------- F ---------- */
	.f {
		display: grid;
		gap: 3px;
	}
	.f li {
		position: relative;
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
		min-height: 11rem;
		background: var(--surface);
		isolation: isolate;
		overflow: hidden;
	}
	.f .body {
		display: grid;
		gap: 0.35rem;
		padding: clamp(1.25rem, 2.5vw, 1.75rem);
	}
	.f .spec {
		font-family: var(--font-display);
		font-size: clamp(1.75rem, 1.4rem + 1.2vw, 2.5rem);
		font-weight: 600;
		line-height: 1.05;
	}
	.f .hero {
		aspect-ratio: 4 / 5;
		color: var(--primary-foreground);
	}
	.f .hero img {
		position: absolute;
		inset: 0;
		z-index: -2;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.f .hero::before {
		content: '';
		position: absolute;
		inset: 0;
		z-index: -1;
		background: linear-gradient(
			to top,
			color-mix(in oklch, var(--foreground) 72%, transparent) 0%,
			color-mix(in oklch, var(--foreground) 30%, transparent) 38%,
			transparent 60%
		);
	}
	.f .hero .spec {
		color: var(--primary-foreground);
		font-size: clamp(2.5rem, 1.8rem + 3vw, 4.5rem);
	}
	.f .hero .text {
		color: color-mix(in oklch, var(--primary-foreground) 85%, transparent);
	}
	@media (min-width: 700px) {
		.f {
			grid-template-columns: repeat(4, 1fr);
			grid-auto-rows: minmax(12rem, auto);
			grid-auto-flow: dense;
		}
		.f .hero {
			grid-column: span 2;
			grid-row: span 2;
			aspect-ratio: auto;
		}
		.f .wide {
			grid-column: span 2;
		}
	}

	/* ---------- B ---------- */
	.b {
		position: relative;
		overflow: hidden;
		isolation: isolate;
		padding: 6px;
	}
	.b .bg {
		position: absolute;
		inset: 0;
		z-index: -1;
		width: 100%;
		height: 100%;
		object-fit: cover;
		filter: blur(5px);
		transform: scale(1.1);
	}
	.b ul {
		display: grid;
		gap: 6px;
	}
	.b li {
		display: grid;
		align-content: start;
		gap: 0.4rem;
		padding: 1.5rem clamp(1.25rem, 3vw, 2rem);
		background: color-mix(in oklch, var(--background) 82%, transparent);
	}
	.b .spec {
		margin-top: 0.4rem;
	}
	@media (min-width: 700px) {
		.b ul {
			grid-template-columns: 1fr 1fr;
		}
		.b li {
			min-height: 10rem;
		}
		.b li:nth-child(odd):last-child {
			grid-column: 1 / -1;
		}
	}

	/* ---------- C ---------- */
	.c {
		display: grid;
		gap: 3px;
	}
	.c li {
		position: relative;
		overflow: hidden;
		isolation: isolate;
		background: var(--surface);
	}
	.c img {
		position: absolute;
		inset: 0 0 0 auto;
		z-index: -2;
		width: 62%;
		height: 100%;
		object-fit: cover;
		filter: blur(6px);
		transform: scale(1.15);
		transition:
			filter 250ms ease-out,
			transform 250ms ease-out;
	}
	.c li::before {
		content: '';
		position: absolute;
		inset: 0;
		z-index: -1;
		background: linear-gradient(
			90deg,
			var(--surface) 38%,
			color-mix(in oklch, var(--surface) 70%, transparent) 55%,
			transparent 100%
		);
	}
	.c .body {
		display: grid;
		gap: 0.35rem;
		max-width: 40rem;
		padding: 1.5rem clamp(1.25rem, 3vw, 2.25rem);
	}
	.c .spec {
		margin-top: 0.3rem;
	}
	@media (hover: hover) {
		.c li:hover img {
			filter: blur(0);
			transform: scale(1.02);
		}
	}
	@media (min-width: 900px) {
		.c .body {
			padding-block: 2.25rem;
		}
		.c h3 {
			font-size: 1.375rem;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.c img {
			transition: none;
		}
	}
</style>
