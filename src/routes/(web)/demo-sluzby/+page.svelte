<!--
	TEMPORARY demo: three variants of the home "Čo robíme" section as long tiles with a blurred real
	photo behind. Not linked, noindex. Delete once a variant is chosen.
-->
<script lang="ts">
	import SectionHeader from '$lib/components/atoms/SectionHeader.svelte';

	let { data } = $props();

	// Demo mapping service index -> photo. 22 and 17 stand in for exterior and fireplace (no real photo yet).
	const PHOTO = ['3', '15', '18', '22', '13', '12', '17'];
	const photo = (i: number) => `/koncept/${PHOTO[i % PHOTO.length]}.webp`;
	const services = $derived(data.content.services);
</script>

<svelte:head>
	<title>Demo: Čo robíme</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<!-- A: each service its own strip with its own blurred photo, strips joined by a grout line -->
<section class="web-container">
	<div class="web-section">
		<p class="label">Variant A · Pásy, každá služba vlastná fotka</p>
		<SectionHeader title="Čo robíme" class="mb-[clamp(1.25rem,4vw,3rem)]" />
		<ul class="a">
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

<!-- B: one blurred photo behind the whole section, tiles laid on it like a wall, the photo shows in the joints -->
<section class="web-container">
	<div class="web-section">
		<p class="label">Variant B · Stena, jedna fotka presvitá škárami</p>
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

<!-- C: text on stone, the photo sits in the right part of the strip and sharpens on hover -->
<section class="web-container">
	<div class="web-section">
		<p class="label">Variant C · Pás s fotkou vpravo, pri hoveri zaostrí</p>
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

<!-- D: dark strips, the photo darkened under light text, parameter in champagne -->
<section class="web-container">
	<div class="web-section">
		<p class="label">Variant D · Tmavé pásy, fotka pod stmavením</p>
		<SectionHeader title="Čo robíme" class="mb-[clamp(1.25rem,4vw,3rem)]" />
		<ul class="d">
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
	/* ---------- D ---------- */
	.d {
		display: grid;
		gap: 3px;
	}
	.d li {
		position: relative;
		overflow: hidden;
		isolation: isolate;
		background: var(--foreground);
		color: var(--primary-foreground);
	}
	.d img {
		position: absolute;
		inset: 0;
		z-index: -1;
		width: 100%;
		height: 100%;
		object-fit: cover;
		filter: blur(6px) brightness(0.42) saturate(1.1);
		transform: scale(1.1);
	}
	.d .body {
		display: grid;
		gap: 0.35rem;
		padding: 1.5rem clamp(1.25rem, 3vw, 2.25rem);
	}
	.d .text {
		color: color-mix(in oklch, var(--primary-foreground) 78%, transparent);
	}
	.d .spec {
		color: var(--champagne);
	}
	@media (min-width: 900px) {
		.d .body {
			grid-template-columns: 1.1fr 1.4fr auto;
			align-items: baseline;
			gap: 2rem;
			padding-block: 2.25rem;
		}
		.d h3 {
			font-size: 1.25rem;
		}
		.d .spec {
			font-size: 1.125rem;
			text-align: right;
		}
	}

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

	/* ---------- A ---------- */
	.a {
		display: grid;
		gap: 3px;
		background: var(--grout);
		border: 3px solid var(--grout);
	}
	.a li {
		position: relative;
		overflow: hidden;
		isolation: isolate;
		background: var(--background);
	}
	.a img {
		position: absolute;
		inset: 0;
		z-index: -2;
		width: 100%;
		height: 100%;
		object-fit: cover;
		filter: blur(7px);
		transform: scale(1.2);
	}
	/* Stone wash: nearly solid under the text, the photo breathes on the right. */
	.a li::before {
		content: '';
		position: absolute;
		inset: 0;
		z-index: -1;
		background: linear-gradient(
			90deg,
			color-mix(in oklch, var(--background) 92%, transparent) 0%,
			color-mix(in oklch, var(--background) 80%, transparent) 40%,
			color-mix(in oklch, var(--background) 20%, transparent) 100%
		);
	}
	.a .body {
		display: grid;
		gap: 0.35rem;
		padding: 1.4rem clamp(1.25rem, 3vw, 2.25rem);
	}
	@media (min-width: 900px) {
		.a .body {
			grid-template-columns: 1.1fr 1.4fr auto;
			align-items: baseline;
			gap: 2rem;
			padding-block: 2rem;
		}
		.a h3 {
			font-size: 1.25rem;
		}
		.a .spec {
			font-size: 1.125rem;
			text-align: right;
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
		/* Long tiles two per row; an odd last tile spans the full row. */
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
			filter: blur(0) saturate(1);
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
