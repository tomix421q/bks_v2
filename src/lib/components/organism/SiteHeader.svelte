<!--
	Site bar (direction Lesk, spec P1): transparent on top, frosted glass with a grout hairline once
	the page scrolls, hides while scrolling down and returns on the way up. Below 900 px a "Menu"
	button opens a full-screen sheet with big Bodoni links and the main action within thumb reach.
	The sheet stays in the DOM, so without JS it is shown as a plain block under the bar.
-->
<script lang="ts">
	import { page } from '$app/state';
	import { afterNavigate } from '$app/navigation';
	import {
		COMPANY,
		DEFAULT_LOGO,
		NAV_ITEMS,
		ROUTES,
		UI_TEXT,
		type CompanyInfo,
		type Logo
	} from '$lib/content/site';
	import Button from '$lib/components/atoms/Button.svelte';

	let { company, logo = DEFAULT_LOGO }: { company: CompanyInfo; logo?: Logo } = $props();

	const HIDE_AFTER = 240;

	let open = $state(false);
	let scrolled = $state(false);
	let hidden = $state(false);

	afterNavigate(() => (open = false));

	$effect(() => {
		let last = scrollY;
		const onScroll = () => {
			const y = scrollY;
			scrolled = y > 8;
			hidden = y > last && y > HIDE_AFTER;
			last = y;
		};
		onScroll();
		addEventListener('scroll', onScroll, { passive: true });
		return () => removeEventListener('scroll', onScroll);
	});

	// The open menu locks the page and tells the dock (via the root attribute) to step aside.
	$effect(() => {
		const root = document.documentElement;
		root.style.overflow = open ? 'hidden' : '';
		if (open) root.dataset.menuOpen = '';
		else delete root.dataset.menuOpen;
		return () => {
			root.style.overflow = '';
			delete root.dataset.menuOpen;
		};
	});

	const isActive = (href: string) =>
		href === ROUTES.home ? page.url.pathname === href : page.url.pathname.startsWith(href);
</script>

<svelte:window onkeydown={(e) => e.key === 'Escape' && (open = false)} />

<svelte:head>
	<noscript>
		<style>
			[data-menu-button] {
				display: none !important;
			}
			[data-menu] {
				position: static !important;
				visibility: visible !important;
				padding-top: 5.5rem !important;
			}
		</style>
	</noscript>
</svelte:head>

<header class="bar" class:scrolled class:hidden={hidden && !open}>
	<a href={ROUTES.home} class="brand" aria-label={UI_TEXT.nav.home}>
		<!-- width/height are the file's own size, so the box is reserved (no layout shift). -->
		<img src={logo.src} alt="" width={logo.width ?? undefined} height={logo.height ?? 32} />
		<span>{COMPANY.shortName}</span>
	</a>

	<nav class="links" aria-label={UI_TEXT.nav.label}>
		{#each NAV_ITEMS as item (item.href)}
			<a href={item.href} aria-current={isActive(item.href) ? 'page' : undefined}>{item.text}</a>
		{/each}
		<Button variant="tile" size="sm" href={ROUTES.contact}>{UI_TEXT.cta.primaryShort}</Button>
	</nav>

	<button
		type="button"
		class="menu-btn"
		data-menu-button
		aria-expanded={open}
		aria-controls="mobile-menu"
		onclick={() => (open = !open)}
	>
		<span>{open ? UI_TEXT.nav.close : UI_TEXT.nav.menu}</span>
		<i aria-hidden="true" class:open></i>
	</button>
</header>

<nav
	id="mobile-menu"
	data-menu
	class="sheet"
	class:open
	aria-label={UI_TEXT.nav.menu}
	inert={!open}
>
	{#each NAV_ITEMS as item, i (item.href)}
		<a
			href={item.href}
			class="display"
			style:--i={i}
			aria-current={isActive(item.href) ? 'page' : undefined}>{item.text}</a
		>
	{/each}
	<div class="sheet-cta" style:--i={NAV_ITEMS.length}>
		{#if company.phone}
			<Button variant="line" href={company.phone.href} class="justify-self-start"
				>{UI_TEXT.cta.call} {company.phone.display}</Button
			>
		{/if}
		<Button variant="tile" size="wide" href={ROUTES.contact}>{UI_TEXT.cta.primary}</Button>
	</div>
</nav>

<style>
	.bar {
		position: fixed;
		inset: 0 0 auto;
		z-index: 30;
		display: flex;
		align-items: center;
		gap: 2rem;
		height: 4.5rem;
		padding-inline: max(var(--pad, 1.25rem), calc((100% - 100rem) / 2));
		border-bottom: 1px solid transparent;
		view-transition-name: site-header;
		transition:
			translate 0.45s var(--ease-out-expo),
			background-color 0.3s ease,
			border-color 0.3s ease;
	}
	.bar.scrolled {
		background: color-mix(in oklch, var(--background) 82%, transparent);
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
		min-height: 2.75rem;
		color: var(--foreground);
		text-decoration: none;
	}
	.brand img {
		height: 1.75rem;
		width: auto;
		max-width: 4rem;
		object-fit: contain;
	}
	.brand span {
		font-size: 0.95rem;
		font-weight: 700;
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
	.links a:not(:global(.tile)) {
		display: inline-flex;
		align-items: center;
		min-height: 2.75rem;
		color: var(--foreground);
		text-decoration: underline;
		text-decoration-color: transparent;
		text-underline-offset: 0.4em;
		transition: text-decoration-color 0.25s ease;
	}
	.links a:not(:global(.tile)):hover,
	.links a[aria-current='page'] {
		text-decoration-color: var(--grout);
	}
	.links a[aria-current='page'] {
		text-decoration-color: var(--foreground);
	}

	.menu-btn {
		display: inline-flex;
		align-items: center;
		gap: 0.75rem;
		min-height: 2.75rem;
		margin-left: auto;
		padding: 0 0.25rem;
		border: 0;
		background: none;
		color: var(--foreground);
		font: inherit;
		font-size: 0.9375rem;
		font-weight: 600;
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
		inset-inline: 0;
		top: 50%;
		border-top: 1.5px solid currentColor;
		translate: 0 -50%;
		opacity: 0;
		transition:
			rotate 0.35s var(--ease-out-expo),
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
	.menu-btn:focus-visible,
	.brand:focus-visible,
	.links a:focus-visible,
	.sheet a:focus-visible {
		outline: 2px solid var(--brand);
		outline-offset: 3px;
	}

	/* Mobile sheet: big links in the display face, the main action at the bottom. */
	.sheet {
		position: fixed;
		inset: 0;
		z-index: 25;
		display: flex;
		flex-direction: column;
		padding: 5.5rem var(--pad, 1.25rem) calc(1.25rem + env(safe-area-inset-bottom));
		overflow-y: auto;
		background: var(--background);
		visibility: hidden;
	}
	.sheet.open {
		visibility: visible;
	}
	.sheet a.display {
		padding-block: 0.9rem;
		border-bottom: 1px solid var(--grout);
		color: var(--foreground);
		font-family: var(--font-display);
		font-size: clamp(2.25rem, 11vw, 3rem);
		font-variation-settings: 'opsz' 28;
		font-weight: 500;
		line-height: 1.05;
		text-decoration: none;
	}
	.sheet a.display[aria-current='page'] {
		color: var(--brand);
	}
	.sheet-cta {
		display: grid;
		gap: 0.5rem;
		margin-top: auto;
		padding-top: 1.5rem;
	}
	@media (prefers-reduced-motion: no-preference) {
		.sheet.open {
			animation: sheet 0.45s var(--ease-out-expo) both;
		}
		.sheet.open > * {
			animation: rise-in 0.6s var(--ease-out-expo) both;
			animation-delay: calc(80ms + var(--i) * 50ms);
		}
	}
	@keyframes sheet {
		from {
			clip-path: inset(0 0 100% 0);
		}
		to {
			clip-path: inset(0);
		}
	}
	@keyframes rise-in {
		from {
			opacity: 0;
			translate: 0 1rem;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.bar,
		.menu-btn i,
		.menu-btn i::before,
		.menu-btn i::after {
			transition: none;
		}
	}

	@media (min-width: 900px) {
		.links {
			display: flex;
		}
		.menu-btn,
		.sheet {
			display: none;
		}
	}
</style>
