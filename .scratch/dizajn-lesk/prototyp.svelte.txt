<!--
	THROWAWAY PROTOTYPE of the design direction "Lesk" (not committed, not linked).
	Round 2: brand blue, quiet nav + mobile menu, drifting window light, mobile-first hero,
	native <dialog> lightbox. Heading face via ?font=bodoni|brygada|libre.
	Brygada 1918 and Libre Bodoni load from Google Fonts here only to compare them without
	adding packages; the real site would self-host the winner via @fontsource.
-->
<script lang="ts">
	import '@fontsource-variable/bodoni-moda/opsz.css';
	import { flushSync, tick } from 'svelte';
	import { page } from '$app/state';
	import { prefersReducedMotion } from 'svelte/motion';

	const FONTS = {
		bodoni: 'Bodoni Moda',
		brygada: 'Brygada 1918',
		libre: 'Libre Bodoni'
	} as const;
	type FontKey = keyof typeof FONTS;
	const font = $derived<FontKey>(
		(page.url.searchParams.get('font') ?? '') in FONTS
			? (page.url.searchParams.get('font') as FontKey)
			: 'bodoni'
	);

	const BGS = { svetlik: 'Svetlík', sikmy: 'Šikmý svetlík', pasy: 'Pásy svetla' } as const;
	type BgKey = keyof typeof BGS;
	const bg = $derived<BgKey>(
		(page.url.searchParams.get('bg') ?? '') in BGS
			? (page.url.searchParams.get('bg') as BgKey)
			: 'svetlik'
	);

	type Photo = { src: string; alt: string; title: string; place: string };
	const PHOTOS: Photo[] = [
		{
			src: '/koncept/17.webp',
			alt: 'Kúpeľňa s veľkoformátovým obkladom v betónovom dizajne',
			title: 'Kúpeľňa v betónovom dizajne',
			place: 'Bratislava'
		},
		{
			src: '/koncept/15.webp',
			alt: 'Kúpeľňa s dreveným umývadlovým pultom',
			title: 'Kúpeľňa s dreveným pultom',
			place: 'Senec'
		},
		{
			src: '/koncept/18.webp',
			alt: 'Sprcha s mramorovým obkladom',
			title: 'Sprcha s mramorom',
			place: 'Bratislava'
		},
		{
			src: '/koncept/23.webp',
			alt: 'Sprchový kút s antracitovým obkladom',
			title: 'Sprchový kút',
			place: 'Pezinok'
		},
		{
			src: '/koncept/13.webp',
			alt: 'WC s tmavou stenou',
			title: 'WC s tmavou stenou',
			place: 'Bratislava'
		},
		{
			src: '/koncept/22.webp',
			alt: 'Chodba s veľkoformátovou dlažbou',
			title: 'Chodba vo veľkoformáte',
			place: 'Stupava'
		},
		{ src: '/koncept/12.webp', alt: 'Obklad kúpeľne', title: 'Kúpeľňa', place: 'Bratislava' },
		{ src: '/koncept/3.webp', alt: 'Obklad kúpeľne', title: 'Kúpeľňa', place: 'Bratislava' },
		// Prototype only: two repeats so 2 large + 8 small tiles fill four full rows.
		{
			src: '/koncept/18.webp',
			alt: 'Sprcha s mramorovým obkladom',
			title: 'Sprcha s mramorom',
			place: 'Bratislava'
		},
		{
			src: '/koncept/13.webp',
			alt: 'WC s tmavou stenou',
			title: 'WC s tmavou stenou',
			place: 'Bratislava'
		}
	];
	const SERVICES = [
		[
			'Obklady a dlažby',
			'Klasické aj veľkoformátové, rektifikované aj s kalibrovanou hranou.',
			'do 160×320 cm'
		],
		['Rekonštrukcie bytov a domov', 'Kúpeľňa, WC aj kuchyňa od búrania po odovzdanie.', 'na kľúč'],
		['Jolly hrany', 'Rohy obkladu rezané pod uhlom namiesto plastových líšt.', '45°'],
		[
			'Exteriérové dlažby na terče',
			'Terasy a balkóny bez lepidla, s odtokom vody pod dlažbou.',
			'dlažba 2 cm'
		],
		['Realizácia krbov', 'Obklad krbu a okolia veľkoformátom alebo kameňom.', 'obklad, murovanie']
	];
	const MENU = [
		['Práca', '#praca'],
		['Služby', '#sluzby'],
		['O nás', '#praca'],
		['Kontakt', '#kontakt']
	];

	// Hero "laying": 6 × 8 cells over the photo, removed in a diagonal wave from the top-left corner.
	const COLS = 6;
	const ROWS = 8;
	const cells = Array.from({ length: COLS * ROWS }, (_, i) => (i % COLS) + Math.floor(i / COLS));

	// ---------- Nav: transparent on top, frosted once scrolled, hides on the way down ----------
	let scrolled = $state(false);
	let navHidden = $state(false);
	let menuOpen = $state(false);
	let pastHero = $state(false);
	let hero = $state<HTMLElement>();

	$effect(() => {
		let last = scrollY;
		const onScroll = () => {
			const y = scrollY;
			scrolled = y > 8;
			navHidden = y > last && y > 240;
			last = y;
		};
		onScroll();
		addEventListener('scroll', onScroll, { passive: true });
		return () => removeEventListener('scroll', onScroll);
	});

	// The bottom CTA (mobile) appears once the hero has left the screen.
	$effect(() => {
		if (!hero) return;
		const io = new IntersectionObserver(([e]) => (pastHero = !e.isIntersecting), {
			rootMargin: '0px 0px -40% 0px'
		});
		io.observe(hero);
		return () => io.disconnect();
	});

	$effect(() => {
		document.documentElement.style.overflow = menuOpen ? 'hidden' : '';
		return () => (document.documentElement.style.overflow = '');
	});

	// The window light pauses while the tab is hidden.
	let lightPaused = $state(false);
	$effect(() => {
		const onVis = () => (lightPaused = document.hidden);
		document.addEventListener('visibilitychange', onVis);
		return () => document.removeEventListener('visibilitychange', onVis);
	});

	// ---------- Lightbox: native modal <dialog> + shared-element view transition ----------
	let dialog = $state<HTMLDialogElement>();
	let open = $state<number | null>(null);
	let named = $state<number | null>(null);
	const tiles: HTMLElement[] = [];

	function transition(update: () => Promise<void>) {
		if (!document.startViewTransition || prefersReducedMotion.current) {
			void update();
			return null;
		}
		document.documentElement.classList.add('vt-photo');
		const vt = document.startViewTransition(update);
		vt.finished.finally(() => document.documentElement.classList.remove('vt-photo'));
		return vt;
	}

	function show(i: number) {
		flushSync(() => (named = i));
		transition(async () => {
			named = null;
			open = i;
			await tick();
			dialog?.showModal();
		});
	}

	function hide() {
		if (open === null) return;
		const i = open;
		// After paging, the matching tile may be off screen: bring it in so the photo lands on it.
		tiles[i]?.scrollIntoView({ block: 'nearest' });
		const vt = transition(async () => {
			dialog?.close();
			open = null;
			named = i;
			await tick();
		});
		if (vt) vt.finished.finally(() => (named = null));
		else named = null;
	}

	function step(d: number) {
		if (open === null) return;
		open = (open + d + PHOTOS.length) % PHOTOS.length;
	}

	// Preload the neighbours, so paging never waits.
	$effect(() => {
		if (open === null) return;
		for (const d of [1, -1])
			new Image().src = PHOTOS[(open + d + PHOTOS.length) % PHOTOS.length].src;
	});

	let touchX = 0;
	let touchY = 0;
	function ontouchstart(e: TouchEvent) {
		touchX = e.changedTouches[0].clientX;
		touchY = e.changedTouches[0].clientY;
	}
	function ontouchend(e: TouchEvent) {
		const dx = e.changedTouches[0].clientX - touchX;
		const dy = e.changedTouches[0].clientY - touchY;
		if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
		else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) hide();
	}

	function onkeydown(e: KeyboardEvent) {
		if (menuOpen && e.key === 'Escape') menuOpen = false;
		if (open === null) return;
		if (e.key === 'ArrowRight') step(1);
		else if (e.key === 'ArrowLeft') step(-1);
	}
</script>

<svelte:window {onkeydown} />
<svelte:head>
	<title>Prototyp · Lesk</title>
	{#if font !== 'bodoni'}
		<link rel="preconnect" href="https://fonts.googleapis.com" />
		<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
		<link
			rel="stylesheet"
			href="https://fonts.googleapis.com/css2?family=Brygada+1918:wght@400..700&family=Libre+Bodoni:wght@400..700&display=swap"
		/>
	{/if}
</svelte:head>

<div class="lesk" data-font={font}>
	<div class="light" class:paused={lightPaused} aria-hidden="true">
		{#if bg === 'svetlik' || bg === 'sikmy'}
			<!-- Sunlight from a skylight: a soft-edged patch that shows the tile grout, drifting like the sun. -->
			<span class="sun" class:slant={bg === 'sikmy'}
				><span class="grid"></span><span class="mullion"></span></span
			>
		{:else}
			<span class="pane p1"></span>
			<span class="pane p2"></span>
			<span class="pane p3"></span>
		{/if}
	</div>

	<div class="switch">
		<nav aria-label="Variant písma">
			{#each Object.entries(FONTS) as [key, label] (key)}
				<a
					href="?font={key}&bg={bg}"
					data-sveltekit-noscroll
					aria-current={key === font ? 'true' : undefined}>{label}</a
				>
			{/each}
		</nav>
		<nav aria-label="Variant pozadia">
			{#each Object.entries(BGS) as [key, label] (key)}
				<a
					href="?font={font}&bg={key}"
					data-sveltekit-noscroll
					aria-current={key === bg ? 'true' : undefined}>{label}</a
				>
			{/each}
		</nav>
	</div>

	<!-- Primary action as two glazed tiles joined by a grout line: label tile + arrow tile. -->
	{#snippet cta(label: string, variant = '', onclick?: () => void)}
		<a href="#kontakt" class="cta {variant}" {onclick}>
			<span class="cta-label">{label}</span>
			<span class="cta-arrow" aria-hidden="true">
				<svg viewBox="0 0 16 16" width="16" height="16"
					><path
						d="M2 8h11M9 4l4 4-4 4"
						fill="none"
						stroke="currentColor"
						stroke-width="1.5"
						stroke-linecap="square"
					/></svg
				>
			</span>
		</a>
	{/snippet}

	<header class="bar" class:scrolled class:hidden={navHidden && !menuOpen}>
		<a href="/prototyp-lesk" class="brand" aria-label="BKS Obkladačské práce, domov">
			<img src="/logo/graphicTransparent.png" alt="" width="478" height="318" />
			<span>BKS</span>
		</a>
		<nav class="links" aria-label="Hlavná navigácia">
			<a href="#praca">Práca</a><a href="#sluzby">Služby</a><a href="#praca">O nás</a>
			{@render cta('Cenová ponuka', 'sm')}
		</nav>
		<button
			type="button"
			class="menu-btn"
			aria-expanded={menuOpen}
			aria-controls="lesk-menu"
			onclick={() => (menuOpen = !menuOpen)}
		>
			<span>{menuOpen ? 'Zavrieť' : 'Menu'}</span>
			<i aria-hidden="true" class:open={menuOpen}></i>
		</button>
	</header>

	{#if menuOpen}
		<nav id="lesk-menu" class="sheet" aria-label="Menu">
			{#each MENU as [text, href], i (text)}
				<a {href} class="display" style:--i={i} onclick={() => (menuOpen = false)}>{text}</a>
			{/each}
			<div class="sheet-cta" style:--i={MENU.length}>
				{@render cta('Nezáväzná cenová ponuka', 'wide', () => (menuOpen = false))}
			</div>
		</nav>
	{/if}

	<section class="hero" bind:this={hero}>
		<div class="copy">
			<h1 class="display">Obklady pre tých najnáročnejších</h1>
			<p class="lede">
				Kúpeľne, WC a celé byty v Bratislave a okolí. Obklad a dlažbu kladieme 25 rokov, vrátane
				veľkoformátu do 160×320 cm.
			</p>
			<div class="actions">
				{@render cta('Nezáväzná cenová ponuka')}
				<a href="#praca" class="quiet">Pozrieť prácu</a>
			</div>
		</div>
		<figure class="hero-photo">
			<img src={PHOTOS[0].src} alt={PHOTOS[0].alt} width="800" height="1067" fetchpriority="high" />
			<div class="cells" aria-hidden="true" style:--cols={COLS}>
				{#each cells as d, i (i)}<span style:--d={d}></span>{/each}
			</div>
			<div class="grout" aria-hidden="true" style:--cols={COLS} style:--rows={ROWS}></div>
			<div class="sweep" aria-hidden="true"></div>
			<figcaption>{PHOTOS[0].title} · {PHOTOS[0].place}</figcaption>
		</figure>
	</section>

	<section id="sluzby" class="section">
		<div class="head">
			<h2 class="display h2">Čo robíme</h2>
		</div>
		<ul class="rows">
			{#each SERVICES as [name, text, spec] (name)}
				<li>
					<span class="name">{name}</span>
					<span class="spec">{spec}</span>
					<span class="text">{text}</span>
				</li>
			{/each}
		</ul>
	</section>

	<section id="praca" class="section">
		<div class="head">
			<h2 class="display h2">Ukážka práce</h2>
			<a href="#praca" class="quiet">Celá galéria</a>
		</div>
		<ul class="wall">
			{#each PHOTOS as photo, i (i)}
				<li class:big={i === 0 || i === 5}>
					<button
						type="button"
						bind:this={tiles[i]}
						onclick={() => show(i)}
						aria-label="Zväčšiť: {photo.title}"
					>
						<img
							src={photo.src}
							alt={photo.alt}
							width="800"
							height="1067"
							loading="lazy"
							decoding="async"
							style:view-transition-name={named === i ? 'lesk-photo' : undefined}
						/>
						<span class="tag">{photo.title}<em>{photo.place}</em></span>
					</button>
				</li>
			{/each}
		</ul>
	</section>

	<section id="kontakt" class="section closing">
		<h2 class="display h2">Povedzte nám, čo plánujete</h2>
		{@render cta('Nezáväzná cenová ponuka')}
	</section>

	<div class="dock" class:on={pastHero && !menuOpen && open === null}>
		{@render cta('Nezáväzná cenová ponuka', 'wide')}
	</div>

	<dialog
		bind:this={dialog}
		class="viewer"
		aria-label="Prehliadač fotiek"
		oncancel={(e) => {
			e.preventDefault();
			hide();
		}}
		{ontouchstart}
		{ontouchend}
	>
		{#if open !== null}
			<button class="scrim" type="button" tabindex="-1" aria-hidden="true" onclick={hide}></button>
			<img
				src={PHOTOS[open].src}
				alt={PHOTOS[open].alt}
				width="800"
				height="1067"
				style:view-transition-name={named === null ? 'lesk-photo' : undefined}
			/>
			<div class="meta">
				<p>
					<span class="count">{open + 1} / {PHOTOS.length}</span>
					{PHOTOS[open].title} · {PHOTOS[open].place}
				</p>
				<span class="nav">
					<button type="button" onclick={() => step(-1)} aria-label="Predchádzajúca fotka">
						<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
					</button>
					<button type="button" onclick={() => step(1)} aria-label="Ďalšia fotka">
						<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
					</button>
					<button type="button" onclick={hide} aria-label="Zavrieť">
						<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
					</button>
				</span>
			</div>
		{/if}
	</dialog>
</div>

<style>
	/* ---------- Tokens of the "Lesk" direction (scoped to the prototype) ---------- */
	.lesk {
		--stone: oklch(0.938 0.003 240);
		--stone-deep: oklch(0.905 0.004 240);
		--ink: oklch(0.2 0.006 60);
		--muted: oklch(0.44 0.006 60);
		--grout: oklch(0.82 0.006 70);
		/* BKS blue, from the solid end of the logo gradient (#3a5fb8). */
		--brand: oklch(0.5 0.14 264);
		--brand-ink: oklch(0.99 0.003 264);
		--ease: cubic-bezier(0.16, 1, 0.3, 1);
		--pad: clamp(1.25rem, 4vw, 4rem);
		--display: 'Bodoni Moda Variable', serif;
		color: var(--ink);
		font-family: 'Manrope Variable', sans-serif;
		padding: 4.5rem var(--pad) 0;
		min-height: 100vh;
	}
	:global(body:has(.lesk)) {
		background: oklch(0.938 0.003 240);
	}
	.lesk[data-font='brygada'] {
		--display: 'Brygada 1918', serif;
	}
	.lesk[data-font='libre'] {
		--display: 'Libre Bodoni', serif;
	}

	/* Calmer than round 1: a text-size optical cut, medium weight, no negative tracking, air for accents. */
	.display {
		font-family: var(--display);
		font-weight: 500;
		letter-spacing: 0;
		line-height: 1.05;
		text-wrap: balance;
	}
	[data-font='bodoni'] .display {
		font-variation-settings: 'opsz' 28;
	}
	@media (min-width: 900px) {
		[data-font='bodoni'] .display {
			font-variation-settings: 'opsz' 40;
		}
	}
	[data-font='brygada'] .display {
		letter-spacing: -0.01em;
	}

	/* ---------- Window light: three soft panes drifting slowly, transform + opacity only ---------- */
	.light {
		position: fixed;
		inset: 0;
		z-index: -5;
		pointer-events: none;
		overflow: hidden;
	}
	.pane {
		position: absolute;
		top: -25%;
		height: 150%;
		background: linear-gradient(
			to right,
			oklch(1 0 0 / 0),
			oklch(1 0 0 / 0.6) 35%,
			oklch(1 0 0 / 0.6) 65%,
			oklch(1 0 0 / 0)
		);
		mask-image: linear-gradient(to bottom, transparent, black 25%, black 60%, transparent);
		rotate: 24deg;
		opacity: 0.55;
	}
	.p1 {
		left: 38%;
		width: 16vw;
	}
	.p2 {
		left: 58%;
		width: 9vw;
	}
	.p3 {
		left: 71%;
		width: 16vw;
	}
	@media (prefers-reduced-motion: no-preference) {
		.pane {
			animation: drift 38s ease-in-out infinite alternate;
		}
		.p2 {
			animation-duration: 31s;
			animation-delay: -9s;
		}
		.p3 {
			animation-duration: 44s;
			animation-delay: -17s;
		}
		.light.paused .pane {
			animation-play-state: paused;
		}
	}
	@keyframes drift {
		0% {
			translate: -18vw 0;
			opacity: 0.25;
		}
		50% {
			opacity: 0.7;
		}
		100% {
			translate: 14vw 0;
			opacity: 0.35;
		}
	}

	/*
	 * Skylight: one parallelogram of sun with soft edges (masks, no blur filter), the tile grout
	 * showing only inside the light, and the shadow of the window bar. The whole patch drifts very
	 * slowly, like the sun moving across a wall; only transform and opacity animate.
	 */
	.sun {
		position: absolute;
		top: -10vh;
		left: 8vw;
		width: clamp(22rem, 52vw, 52rem);
		height: 125vh;
		background: oklch(1 0 0 / 0.62);
		mask-image:
			linear-gradient(to right, transparent, black 9%, black 91%, transparent),
			linear-gradient(to bottom, transparent, black 14%, black 70%, transparent);
		mask-composite: intersect;
		-webkit-mask-composite: source-in;
		opacity: 0.9;
	}
	.sun .grid {
		position: absolute;
		inset: 0;
		scale: 1.6;
		background-image:
			repeating-linear-gradient(
				to right,
				transparent 0 calc(7.5rem - 1px),
				oklch(0.72 0.006 70 / 0.35) calc(7.5rem - 1px) 7.5rem
			),
			repeating-linear-gradient(
				to bottom,
				transparent 0 calc(15rem - 1px),
				oklch(0.72 0.006 70 / 0.35) calc(15rem - 1px) 15rem
			);
	}
	/* Slanted variant: the light falls at an angle, the grout inside it stays square to the wall
	   (counter-skew), the window bar shadow slants with the light. */
	.sun.slant {
		transform: skewX(-28deg);
	}
	.sun.slant .grid {
		transform: skewX(28deg);
	}
	/* A hard slanted bar reads as a scratch across the text; keep only a soft shadow band. */
	.sun.slant .mullion {
		width: 5rem;
		background: linear-gradient(to right, transparent, oklch(0.938 0.003 240 / 0.45), transparent);
	}
	.sun .mullion {
		position: absolute;
		top: 0;
		bottom: 0;
		left: 58%;
		width: 1.1rem;
		background: oklch(0.938 0.003 240 / 0.85);
	}
	/* The grout shows only around the hero: it fades over the first screen of scrolling, so it never
	   competes with the hairlines of the content below. */
	@supports (animation-timeline: scroll()) {
		.sun .grid {
			animation: grout-out linear both;
			animation-timeline: scroll(root);
			animation-range: 0 80vh;
		}
	}
	@keyframes grout-out {
		to {
			opacity: 0;
		}
	}
	@media (prefers-reduced-motion: no-preference) {
		.sun {
			animation: sun 70s ease-in-out infinite alternate;
		}
		.light.paused .sun {
			animation-play-state: paused;
		}
	}
	@keyframes sun {
		0% {
			translate: -12vw 0;
			opacity: 0.75;
		}
		100% {
			translate: 22vw 4vh;
			opacity: 0.95;
		}
	}

	/* ---------- Prototype-only switches ---------- */
	.switch {
		position: fixed;
		top: 5.25rem;
		right: 0.75rem;
		z-index: 20;
		display: grid;
		justify-items: end;
		gap: 0.3rem;
		font-size: 0.75rem;
		white-space: nowrap;
	}
	.switch nav {
		display: flex;
		gap: 0.15rem;
		padding: 0.2rem;
		border-radius: 999px;
		background: var(--ink);
	}
	@media (min-width: 900px) {
		.switch {
			top: auto;
			bottom: 1rem;
			right: auto;
			left: 1rem;
			justify-items: start;
		}
	}
	.switch a {
		color: oklch(0.85 0 0);
		padding: 0.35rem 0.65rem;
		border-radius: 999px;
		text-decoration: none;
	}
	.switch a[aria-current] {
		background: var(--stone);
		color: var(--ink);
	}

	/* ---------- Nav ---------- */
	.bar {
		position: fixed;
		inset: 0 0 auto;
		z-index: 30;
		height: 4.5rem;
		display: flex;
		align-items: center;
		gap: 2rem;
		padding-inline: max(var(--pad), calc((100% - 92rem) / 2));
		border-bottom: 1px solid transparent;
		view-transition-name: lesk-bar;
		transition:
			translate 0.45s var(--ease),
			background-color 0.3s ease,
			border-color 0.3s ease;
	}
	.bar.scrolled {
		background: oklch(0.938 0.003 240 / 0.82);
		-webkit-backdrop-filter: blur(14px) saturate(140%);
		backdrop-filter: blur(14px) saturate(140%);
		border-bottom-color: var(--grout);
	}
	.bar.hidden {
		translate: 0 -100%;
	}
	.brand {
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		min-height: 44px;
		color: var(--ink);
		text-decoration: none;
	}
	.brand img {
		height: 1.6rem;
		width: auto;
	}
	.brand span {
		font-weight: 700;
		font-size: 0.95rem;
		letter-spacing: 0.14em;
	}
	.links {
		display: none;
		align-items: center;
		gap: 2.25rem;
		margin-left: auto;
		font-size: 0.9375rem;
		font-weight: 500;
	}
	.links a {
		color: var(--ink);
		text-decoration: underline;
		text-decoration-color: transparent;
		text-underline-offset: 0.4em;
		transition: text-decoration-color 0.25s ease;
	}
	.links a:hover {
		text-decoration-color: var(--grout);
	}
	.links .cta {
		color: var(--brand-ink);
		text-decoration: none;
	}
	.menu-btn {
		margin-left: auto;
		display: inline-flex;
		align-items: center;
		gap: 0.75rem;
		min-height: 44px;
		padding: 0 0.25rem;
		border: 0;
		background: none;
		color: var(--ink);
		font: inherit;
		font-weight: 600;
		font-size: 0.9375rem;
		cursor: pointer;
	}
	.menu-btn i {
		position: relative;
		width: 1.25rem;
		height: 0.5rem;
		border-block: 1.5px solid currentColor;
		transition: border-color 0.2s ease;
	}
	.menu-btn i::before,
	.menu-btn i::after {
		content: '';
		position: absolute;
		left: 0;
		right: 0;
		top: 50%;
		border-top: 1.5px solid currentColor;
		translate: 0 -50%;
		opacity: 0;
		transition:
			rotate 0.35s var(--ease),
			opacity 0.2s ease;
	}
	.menu-btn i.open {
		border-color: transparent;
	}
	.menu-btn i.open::before,
	.menu-btn i.open::after {
		opacity: 1;
	}
	.menu-btn i.open::before {
		rotate: 45deg;
	}
	.menu-btn i.open::after {
		rotate: -45deg;
	}
	@media (min-width: 900px) {
		.links {
			display: flex;
		}
		.menu-btn {
			display: none;
		}
	}

	/* Mobile menu: big links in the display face, the CTA at the bottom within thumb reach. */
	.sheet {
		position: fixed;
		inset: 0;
		z-index: 25;
		display: flex;
		flex-direction: column;
		padding: 5.5rem var(--pad) calc(1.25rem + env(safe-area-inset-bottom));
		background: var(--stone);
	}
	.sheet a.display {
		padding-block: 0.9rem;
		border-bottom: 1px solid var(--grout);
		font-size: clamp(2.25rem, 11vw, 3rem);
		color: var(--ink);
		text-decoration: none;
	}
	.sheet-cta {
		margin-top: auto;
	}
	@media (prefers-reduced-motion: no-preference) {
		.sheet {
			animation: sheet 0.45s var(--ease) both;
		}
		.sheet > * {
			animation: rise-in 0.6s var(--ease) both;
			animation-delay: calc(80ms + var(--i) * 50ms);
		}
	}
	@keyframes sheet {
		from {
			clip-path: inset(0 0 100% 0);
		}
		to {
			clip-path: inset(0 0 0 0);
		}
	}
	@keyframes rise-in {
		from {
			opacity: 0;
			translate: 0 1rem;
		}
	}

	/* ---------- Buttons ---------- */
	/* Two glazed tiles (label + arrow) with a 2px grout joint between them. */
	.cta {
		--h: 3.25rem;
		position: relative;
		display: inline-flex;
		gap: 2px;
		min-height: var(--h);
		border-radius: 2px;
		overflow: hidden;
		background: var(--stone);
		color: var(--brand-ink);
		font-weight: 600;
		font-size: 0.9375rem;
		letter-spacing: 0.005em;
		text-decoration: none;
	}
	.cta > span {
		display: flex;
		align-items: center;
		background: linear-gradient(180deg, oklch(0.535 0.135 264), var(--brand) 60%);
		box-shadow:
			inset 0 1px 0 oklch(1 0 0 / 0.26),
			inset 0 -1px 0 oklch(0.28 0.12 264 / 0.35);
	}
	.cta-label {
		flex: 1;
		padding: 0 1.4rem;
	}
	.cta-arrow {
		justify-content: center;
		width: var(--h);
		overflow: hidden;
	}
	/* Light glancing over polished glaze. */
	.cta::after {
		content: '';
		position: absolute;
		inset: 0;
		background: linear-gradient(105deg, transparent 35%, oklch(1 0 0 / 0.32) 50%, transparent 65%);
		translate: -110% 0;
		pointer-events: none;
	}
	.cta:active > span {
		filter: brightness(0.92);
	}
	@media (hover: hover) and (prefers-reduced-motion: no-preference) {
		.cta:hover::after {
			translate: 110% 0;
			transition: translate 1.1s cubic-bezier(0.45, 0, 0.2, 1);
		}
		.cta:hover .cta-arrow svg {
			animation: arrow-through 0.55s var(--ease);
		}
	}
	@keyframes arrow-through {
		45% {
			translate: 2.2rem 0;
		}
		46% {
			translate: -2.2rem 0;
		}
	}
	.cta.wide {
		--h: 3.5rem;
		width: 100%;
	}
	.cta.sm {
		--h: 2.75rem;
		font-size: 0.875rem;
	}
	.cta.sm .cta-label {
		padding: 0 1rem;
	}
	.cta:focus-visible,
	.quiet:focus-visible,
	.wall button:focus-visible,
	.links a:focus-visible,
	.menu-btn:focus-visible,
	.viewer button:focus-visible {
		outline: 2px solid var(--brand);
		outline-offset: 3px;
	}
	/* Secondary: a grout line that fills with ink from the left on hover. */
	.quiet {
		display: inline-flex;
		align-items: center;
		min-height: 3rem;
		color: var(--ink);
		font-weight: 600;
		font-size: 0.9375rem;
		text-decoration: none;
		background:
			linear-gradient(var(--ink), var(--ink)) left calc(50% + 0.85em) / 0 1px no-repeat,
			linear-gradient(var(--grout), var(--grout)) left calc(50% + 0.85em) / 100% 1px no-repeat;
		transition: background-size 0.45s var(--ease);
	}
	.quiet:hover {
		background-size:
			100% 1px,
			100% 1px;
	}

	/* ---------- Hero: photo first on mobile (the laying is seen), side by side on desktop ---------- */
	.hero {
		display: grid;
		gap: 1.75rem;
		padding-bottom: clamp(3.5rem, 10vw, 8rem);
	}
	.hero h1 {
		font-size: clamp(2.6rem, 11vw, 3.4rem);
	}
	.lede {
		margin-top: 1.1rem;
		max-width: 34rem;
		font-size: 1.0625rem;
		line-height: 1.6;
		color: var(--muted);
	}
	.actions {
		margin-top: 1.5rem;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.25rem 1.75rem;
	}
	.hero-photo {
		order: -1;
		position: relative;
		margin: 0 calc(var(--pad) * -1);
		height: 50svh;
		overflow: hidden;
	}
	.hero-photo img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		display: block;
	}
	.hero-photo figcaption {
		position: absolute;
		left: 1rem;
		bottom: 0.9rem;
		font-size: 0.8125rem;
		color: oklch(1 0 0);
		text-shadow: 0 1px 8px oklch(0 0 0 / 0.5);
	}
	@media (min-width: 900px) {
		.hero {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
			align-items: center;
			gap: clamp(2rem, 5vw, 5rem);
			padding-top: clamp(1.5rem, 3vw, 2.5rem);
		}
		.hero h1 {
			font-size: clamp(3.25rem, 5.3vw, 5.75rem);
		}
		.lede {
			margin-top: 1.75rem;
			font-size: 1.125rem;
		}
		.actions {
			margin-top: 2rem;
		}
		.hero-photo {
			order: 0;
			margin: 0;
			height: min(calc(100svh - 8.5rem), 62rem);
		}
	}

	/* Laying: cells in the page colour fade away corner to corner, then the grout fades, then a sweep. */
	.cells {
		position: absolute;
		inset: 0;
		display: grid;
		grid-template-columns: repeat(var(--cols), 1fr);
		pointer-events: none;
	}
	.cells span {
		background: var(--stone);
		opacity: 0;
	}
	.grout {
		position: absolute;
		inset: 0;
		pointer-events: none;
		opacity: 0;
		background-image:
			repeating-linear-gradient(
				to right,
				transparent 0 calc(100% / var(--cols) - 1.5px),
				var(--stone) calc(100% / var(--cols) - 1.5px) calc(100% / var(--cols))
			),
			repeating-linear-gradient(
				to bottom,
				transparent 0 calc(100% / var(--rows) - 1.5px),
				var(--stone) calc(100% / var(--rows) - 1.5px) calc(100% / var(--rows))
			);
	}
	.sweep {
		position: absolute;
		inset: 0;
		pointer-events: none;
		background: linear-gradient(110deg, transparent 38%, oklch(1 0 0 / 0.4) 50%, transparent 62%);
		translate: -120% 0;
	}
	@media (prefers-reduced-motion: no-preference) {
		.cells span {
			opacity: 1;
			animation: lay 0.32s ease-out both;
			animation-delay: calc(200ms + var(--d) * 70ms);
		}
		.grout {
			animation: grout 1.4s ease-out 0.2s both;
		}
		.sweep {
			animation: sweep 1.6s var(--ease) 1.25s both;
		}
		/* Translate only: the h1 is an LCP candidate and its accents must never be clipped. */
		.hero .copy > * {
			animation: rise 0.9s var(--ease) both;
		}
		.hero .lede {
			animation-delay: 0.12s;
		}
		.hero .actions {
			animation-delay: 0.22s;
		}
	}
	@keyframes lay {
		to {
			opacity: 0;
		}
	}
	@keyframes grout {
		0%,
		60% {
			opacity: 0.9;
		}
		to {
			opacity: 0;
		}
	}
	@keyframes sweep {
		to {
			translate: 120% 0;
		}
	}
	@keyframes rise {
		from {
			translate: 0 0.9rem;
		}
	}

	/* ---------- Sections ---------- */
	/* One content width, so wide monitors keep the composition together. */
	.hero,
	.section {
		max-width: 92rem;
		margin-inline: auto;
	}
	.section {
		padding-block: clamp(3rem, 8vw, 6.5rem);
		border-top: 1px solid var(--grout);
	}
	.head {
		display: flex;
		align-items: end;
		justify-content: space-between;
		gap: 1rem;
		margin-bottom: clamp(1.25rem, 4vw, 3rem);
	}
	.h2 {
		font-size: clamp(2.25rem, 5.5vw, 4.25rem);
	}

	/* Services: on mobile name and value share a line, the description sits below. */
	.rows {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.rows li {
		display: grid;
		grid-template-columns: 1fr auto;
		gap: 0.3rem 1rem;
		padding-block: 1.1rem;
		border-bottom: 1px solid var(--grout);
	}
	.rows li:last-child {
		border-bottom: 0;
	}
	.rows .name {
		font-size: 1.0625rem;
		font-weight: 650;
	}
	.rows .spec {
		font-weight: 600;
		font-size: 0.9375rem;
		font-variant-numeric: tabular-nums;
		color: var(--brand);
		text-align: right;
	}
	.rows .text {
		grid-column: 1 / -1;
		color: var(--muted);
		line-height: 1.55;
	}
	@media (min-width: 900px) {
		.rows li {
			grid-template-columns: 1.1fr 1.4fr 0.8fr;
			align-items: baseline;
			padding-block: 1.6rem;
		}
		.rows .name {
			font-size: 1.25rem;
		}
		.rows .text {
			grid-column: 2;
			grid-row: 1;
		}
		.rows .spec {
			grid-column: 3;
			font-size: 1.125rem;
		}
	}

	/* ---------- Gallery wall: 6px grout, square edges, tiles laid from the corner ---------- */
	.wall {
		list-style: none;
		margin: 0 calc(var(--pad) * -1);
		padding: 0;
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		grid-auto-flow: dense;
		gap: 6px;
	}
	.wall li {
		aspect-ratio: 3 / 4;
		overflow: hidden;
		border-radius: 2px;
		background: var(--stone-deep);
	}
	.wall li.big {
		grid-column: span 2;
		aspect-ratio: 4 / 3;
	}
	@media (min-width: 900px) {
		.wall {
			margin: 0;
			grid-template-columns: repeat(4, 1fr);
		}
		.wall li.big {
			grid-row: span 2;
			aspect-ratio: auto;
		}
		.wall li:nth-child(6) {
			grid-column: 3 / span 2;
		}
	}
	.wall button {
		position: relative;
		display: block;
		width: 100%;
		height: 100%;
		padding: 0;
		border: 0;
		cursor: zoom-in;
		background: none;
		overflow: hidden;
	}
	.wall img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.wall button::after {
		content: '';
		position: absolute;
		inset: 0;
		background: linear-gradient(110deg, transparent 38%, oklch(1 0 0 / 0.35) 50%, transparent 62%);
		translate: -120% 0;
		pointer-events: none;
	}
	.tag {
		position: absolute;
		left: 0.9rem;
		right: 0.9rem;
		bottom: 0.8rem;
		display: flex;
		justify-content: space-between;
		gap: 1rem;
		font-size: 0.8125rem;
		font-weight: 600;
		color: oklch(1 0 0);
		text-align: left;
		text-shadow: 0 1px 10px oklch(0 0 0 / 0.55);
	}
	.tag em {
		font-style: normal;
		font-weight: 400;
		opacity: 0.85;
	}
	/* Mouse: caption and sheen on hover. The zoom sits on the button, so it never fights the reveal. */
	@media (hover: hover) {
		.tag {
			opacity: 0;
		}
		.wall button:hover .tag,
		.wall button:focus-visible .tag {
			opacity: 1;
		}
	}
	@media (hover: hover) and (prefers-reduced-motion: no-preference) {
		.wall button {
			transition: scale 0.9s var(--ease);
		}
		.tag {
			translate: 0 0.5rem;
			transition:
				opacity 0.35s var(--ease),
				translate 0.45s var(--ease);
		}
		.wall button:hover {
			scale: 1.03;
		}
		.wall button:hover::after {
			translate: 120% 0;
			transition: translate 0.9s var(--ease);
		}
		.wall button:hover .tag,
		.wall button:focus-visible .tag {
			translate: 0 0;
		}
	}
	@media (prefers-reduced-motion: no-preference) {
		@supports (animation-timeline: view()) {
			.wall li {
				animation: tile linear both;
				animation-timeline: view();
				animation-range: entry 0% entry 70%;
			}
			.wall li:nth-child(4n + 2) {
				animation-range: entry 8% entry 78%;
			}
			.wall li:nth-child(4n + 3) {
				animation-range: entry 16% entry 86%;
			}
			.wall li:nth-child(4n + 4) {
				animation-range: entry 24% entry 94%;
			}
			.wall li img {
				animation: settle linear both;
				animation-timeline: view();
				animation-range: entry 0% cover 45%;
			}
		}
	}
	/* Touch: without hover, the sheen crosses each photo as it passes the middle of the screen. */
	@media (hover: none) and (prefers-reduced-motion: no-preference) {
		@supports (animation-timeline: view()) {
			.wall button::after {
				animation: pass linear both;
				animation-timeline: view();
				animation-range: cover 30% cover 70%;
			}
		}
	}
	@keyframes tile {
		from {
			clip-path: inset(0 100% 100% 0);
		}
		to {
			clip-path: inset(0 0 0 0);
		}
	}
	@keyframes settle {
		from {
			scale: 1.18;
		}
		to {
			scale: 1;
		}
	}
	@keyframes pass {
		from {
			translate: -120% 0;
		}
		to {
			translate: 120% 0;
		}
	}

	/* ---------- Closing ---------- */
	.closing {
		display: grid;
		gap: 2rem;
		justify-items: start;
		padding-bottom: 9rem;
	}

	/* ---------- Mobile dock: the main action within thumb reach once the hero is gone ---------- */
	.dock {
		position: fixed;
		left: var(--pad);
		right: var(--pad);
		bottom: calc(0.75rem + env(safe-area-inset-bottom));
		z-index: 20;
		translate: 0 calc(100% + 1.5rem);
		transition: translate 0.45s var(--ease);
	}
	.dock.on {
		translate: 0 0;
	}
	.dock .cta {
		box-shadow: 0 14px 30px -14px oklch(0.3 0.1 264 / 0.55);
	}
	@media (min-width: 900px) {
		.dock {
			display: none;
		}
	}

	/* ---------- Viewer: native modal dialog (focus trap, Esc, focus return) ---------- */
	.viewer {
		margin: 0;
		padding: 0;
		width: 100vw;
		height: 100dvh;
		max-width: none;
		max-height: none;
		border: 0;
		background: transparent;
		color: var(--ink);
		overflow: hidden;
	}
	.viewer[open] {
		display: grid;
		place-items: center;
		padding: 4.5rem 0 7.5rem;
	}
	.viewer::backdrop {
		background: transparent;
	}
	.scrim {
		position: absolute;
		inset: 0;
		border: 0;
		background: oklch(0.938 0.003 240 / 0.96);
		cursor: zoom-out;
		view-transition-name: lesk-scrim;
	}
	/* Sized to the photo itself (all 3:4 here), so the morph lands on the photo, not on an empty box. */
	.viewer img {
		position: relative;
		width: min(100%, calc((100dvh - 12rem) * 0.75));
		height: auto;
		border-radius: 2px;
	}
	@media (min-width: 900px) {
		.viewer img {
			width: min(100%, calc((100dvh - 8.5rem) * 0.75));
		}
	}
	.meta {
		position: absolute;
		left: var(--pad);
		right: var(--pad);
		bottom: calc(1rem + env(safe-area-inset-bottom));
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		font-size: 0.875rem;
		view-transition-name: lesk-meta;
	}
	.meta p {
		margin: 0;
		line-height: 1.4;
	}
	.count {
		display: block;
		color: var(--muted);
		font-variant-numeric: tabular-nums;
	}
	.meta .nav {
		display: flex;
		gap: 0.25rem;
		flex: none;
	}
	.meta button {
		display: grid;
		place-items: center;
		width: 2.75rem;
		height: 2.75rem;
		border: 1px solid var(--grout);
		border-radius: 999px;
		background: oklch(1 0 0 / 0.55);
		color: var(--ink);
		cursor: pointer;
	}
	.meta svg {
		width: 1.1rem;
		height: 1.1rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.75;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	@media (min-width: 900px) {
		.viewer[open] {
			padding: 2rem 2rem 6.5rem;
		}
		.meta {
			left: 50%;
			right: auto;
			translate: -50% 0;
			width: min(40rem, calc(100vw - 4rem));
		}
	}

	/* Photo transition: only the photo morphs, the page itself does not crossfade. */
	:global(html.vt-photo::view-transition-old(root)),
	:global(html.vt-photo::view-transition-new(root)) {
		animation: none;
	}
	:global(::view-transition-group(lesk-photo)) {
		animation-duration: 0.55s;
		animation-timing-function: cubic-bezier(0.32, 0.72, 0, 1);
	}
	:global(::view-transition-old(lesk-photo)),
	:global(::view-transition-new(lesk-photo)) {
		height: 100%;
		object-fit: cover;
	}
	:global(::view-transition-group(lesk-scrim)),
	:global(::view-transition-group(lesk-meta)) {
		animation-duration: 0.35s;
	}
</style>
