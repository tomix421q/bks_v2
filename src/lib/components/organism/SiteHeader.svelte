<!--
	Floating glass capsule (concept Mramor), aligned with the page grid. Always glass, so the
	marble and the photos visibly blur behind it; it lifts a little (deeper shadow) once the page
	scrolls. A bright glass pill slides behind the active, hovered or focused link; without JS
	the active link has a static pill. The mobile menu opens inside the same capsule.
-->
<script lang="ts">
	import { page } from '$app/state';
	import { afterNavigate } from '$app/navigation';
	import { slide } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import { prefersReducedMotion } from 'svelte/motion';
	import Menu from '@lucide/svelte/icons/menu';
	import X from '@lucide/svelte/icons/x';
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
	import GlassPanel from '$lib/components/atoms/GlassPanel.svelte';

	let { company, logo = DEFAULT_LOGO }: { company: CompanyInfo; logo?: Logo } = $props();

	let open = $state(false);
	afterNavigate(() => (open = false));

	let scrollY = $state(0);
	const lifted = $derived(scrollY > 8 || open);

	const isActive = (href: string) =>
		href === ROUTES.home ? page.url.pathname === href : page.url.pathname.startsWith(href);
	const activeIndex = $derived(NAV_ITEMS.findIndex((i) => isActive(i.href)));

	// Sliding pill: measure the target item and animate left/width with CSS. The `<li>` is
	// measured, not the link: each `<li>` is `relative`, so a link's offsetLeft would always be 0.
	const items: HTMLLIElement[] = $state([]);
	let hovered = $state<number | null>(null);
	let layoutVersion = $state(0); // bumped when fonts load or the window resizes
	let pill = $state<{ left: number; width: number } | null>(null);
	const targetIndex = $derived(hovered ?? activeIndex);

	$effect(() => {
		document.fonts.ready.then(() => layoutVersion++);
	});

	$effect(() => {
		void layoutVersion;
		const el = items[targetIndex];
		pill = el?.offsetWidth ? { left: el.offsetLeft, width: el.offsetWidth } : null;
	});

	const PILL = 'bg-(--glass-pill) shadow-(--glass-shadow) ring-1 ring-hairline';
</script>

<svelte:window
	bind:scrollY
	onresize={() => layoutVersion++}
	onkeydown={(e) => {
		if (e.key === 'Escape') open = false;
	}}
/>

<!-- Own view-transition name: the header stays still while the page crossfades. -->
<header class="fixed inset-x-0 top-0 z-50 pt-3 [view-transition-name:site-header] md:pt-4">
	<div class="page-container">
		<GlassPanel
			as="nav"
			aria-label={UI_TEXT.nav.label}
			strong={lifted}
			class="flex flex-wrap items-center rounded-[1.75rem] py-1.5 pr-1.5 pl-3 transition-[box-shadow,background-color] duration-500 md:pl-4 {lifted
				? 'glass-lifted'
				: ''}"
		>
			<a
				href={ROUTES.home}
				aria-label={UI_TEXT.nav.home}
				class="flex min-h-11 items-center gap-3 rounded-full pr-2 focus-ring"
			>
				<!-- width/height are the file's own size: with CSS h-8 w-auto they reserve the box (no layout shift). -->
				<img
					src={logo.src}
					alt=""
					width={logo.width ?? undefined}
					height={logo.height ?? 32}
					class="h-8 w-auto max-w-16 object-contain"
				/>
				<span class="text-lg font-semibold tracking-[-0.02em]">{COMPANY.shortName}</span>
			</a>

			<!-- Desktop links -->
			<ul
				class="relative mx-auto hidden items-center md:flex"
				onmouseleave={() => (hovered = null)}
			>
				{#if pill}
					<li
						aria-hidden="true"
						class="absolute inset-y-1 rounded-full {PILL} transition-[left,width] duration-500 ease-(--ease-spring) motion-reduce:transition-none"
						style="left: {pill.left}px; width: {pill.width}px"
					></li>
				{/if}
				{#each NAV_ITEMS as item, i (item.href)}
					{@const active = i === activeIndex}
					<li bind:this={items[i]} class="relative">
						{#if active && !pill}
							<span aria-hidden="true" class="absolute inset-x-0 inset-y-1 rounded-full {PILL}"
							></span>
						{/if}
						<a
							href={item.href}
							aria-current={active ? 'page' : undefined}
							onmouseenter={() => (hovered = i)}
							onfocus={() => (hovered = i)}
							onblur={() => (hovered = null)}
							class="relative inline-flex min-h-12 items-center px-4 text-[0.9375rem] font-medium focus-ring transition-colors duration-200 ease-out {i ===
							targetIndex
								? 'text-foreground'
								: 'text-muted-foreground hover:text-foreground'}">{item.text}</a
						>
					</li>
				{/each}
			</ul>

			<Button href={ROUTES.contact} size="sm" arrow class="hidden md:inline-flex">
				{UI_TEXT.cta.primaryShort}
			</Button>

			<!-- Mobile: call + menu -->
			<div class="ml-auto flex items-center gap-1 md:hidden">
				{#if company.phone}
					<Button href={company.phone.href} size="sm">{UI_TEXT.cta.call}</Button>
				{/if}
				<button
					type="button"
					class="inline-flex size-11 items-center justify-center rounded-full focus-ring"
					aria-expanded={open}
					aria-controls="mobile-menu"
					aria-label={open ? UI_TEXT.nav.closeMenu : UI_TEXT.nav.openMenu}
					onclick={() => (open = !open)}
				>
					{#if open}<X class="size-6" />{:else}<Menu class="size-6" />{/if}
				</button>
			</div>

			{#if open}
				<ul
					id="mobile-menu"
					class="w-full pt-2 pr-2 pb-3 md:hidden"
					transition:slide={{ duration: prefersReducedMotion.current ? 0 : 300, easing: cubicOut }}
				>
					{#each NAV_ITEMS as item, i (item.href)}
						{@const active = i === activeIndex}
						<li class="border-b border-hairline last:border-b-0">
							<a
								href={item.href}
								aria-current={active ? 'page' : undefined}
								class="flex min-h-14 items-center gap-3 text-2xl tracking-[-0.02em] focus-ring {active
									? 'text-foreground'
									: 'text-muted-foreground'}"
							>
								{#if active}<span aria-hidden="true" class="size-2 rounded-full bg-brand"
									></span>{/if}
								{item.text}
							</a>
						</li>
					{/each}
				</ul>
			{/if}
		</GlassPanel>
	</div>
</header>
