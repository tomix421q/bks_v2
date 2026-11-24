<!--
	Editorial header bar: full content width, aligned with the page grid. Clear over the top of
	the page, glass with a bottom hairline once the page scrolls or the mobile menu opens.
	One 2 px brand line slides to the active, hovered or focused link. Without JS the active
	link gets a static line.
-->
<script lang="ts">
	import { page } from '$app/state';
	import { afterNavigate } from '$app/navigation';
	import { slide } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import { prefersReducedMotion } from 'svelte/motion';
	import Menu from '@lucide/svelte/icons/menu';
	import X from '@lucide/svelte/icons/x';
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import { COMPANY, NAV_ITEMS, ROUTES, UI_TEXT, type CompanyInfo } from '$lib/content/site';
	import GlassPanel from '$lib/components/atoms/GlassPanel.svelte';
	import Pill from '$lib/components/atoms/Pill.svelte';

	let { company }: { company: CompanyInfo } = $props();

	let open = $state(false);
	afterNavigate(() => (open = false));

	let scrollY = $state(0);
	const clear = $derived(scrollY < 8 && !open);

	const isActive = (href: string) =>
		href === ROUTES.home ? page.url.pathname === href : page.url.pathname.startsWith(href);
	const activeIndex = $derived(NAV_ITEMS.findIndex((i) => isActive(i.href)));

	// Sliding line: measure the target link and animate left/width with CSS.
	const LINK_PADDING = 12; // px-3, the line spans only the text
	const links: HTMLAnchorElement[] = $state([]);
	let hovered = $state<number | null>(null);
	let layoutVersion = $state(0); // bumped when fonts load or the window resizes
	let line = $state<{ left: number; width: number } | null>(null);
	const targetIndex = $derived(hovered ?? activeIndex);

	$effect(() => {
		document.fonts.ready.then(() => layoutVersion++);
	});

	$effect(() => {
		void layoutVersion;
		const el = links[targetIndex];
		line = el?.offsetWidth
			? { left: el.offsetLeft + LINK_PADDING, width: el.offsetWidth - 2 * LINK_PADDING }
			: null;
	});
</script>

<svelte:window
	bind:scrollY
	onresize={() => layoutVersion++}
	onkeydown={(e) => {
		if (e.key === 'Escape') open = false;
	}}
/>

<!-- Own view-transition name: the header stays still while the page crossfades. -->
<GlassPanel
	as="header"
	{clear}
	class="fixed inset-x-0 top-0 z-50 border-x-0 border-t-0 [view-transition-name:site-header]"
>
	<nav
		aria-label={UI_TEXT.nav.label}
		class="page-container flex flex-wrap items-center py-2 md:py-4"
	>
		<a
			href={ROUTES.home}
			aria-label={UI_TEXT.nav.home}
			class="-ml-1 flex min-h-11 items-center gap-3 rounded-full pr-2 pl-1 focus-ring"
		>
			<img src="/logo/graphicTransparent.png" alt="" width="48" height="32" />
			<span class="text-lg font-semibold tracking-[-0.02em]">{COMPANY.shortName}</span>
		</a>

		<!-- Desktop links -->
		<ul class="relative mx-auto hidden items-center md:flex" onmouseleave={() => (hovered = null)}>
			{#if line}
				<li
					aria-hidden="true"
					class="absolute bottom-1.5 h-0.5 rounded-full bg-brand transition-[left,width] duration-300 ease-out motion-reduce:transition-none"
					style="left: {line.left}px; width: {line.width}px"
				></li>
			{/if}
			{#each NAV_ITEMS as item, i (item.href)}
				{@const active = i === activeIndex}
				<li>
					<a
						bind:this={links[i]}
						href={item.href}
						aria-current={active ? 'page' : undefined}
						onmouseenter={() => (hovered = i)}
						onfocus={() => (hovered = i)}
						onblur={() => (hovered = null)}
						class="relative inline-flex min-h-11 items-center px-3 text-[0.9375rem] focus-ring transition-colors duration-200 ease-out {active &&
						!line
							? 'after:absolute after:inset-x-3 after:bottom-1.5 after:h-0.5 after:rounded-full after:bg-brand'
							: ''} {i === targetIndex
							? 'text-foreground'
							: 'text-muted-foreground hover:text-foreground'}">{item.text}</a
					>
				</li>
			{/each}
		</ul>

		<Pill
			href={ROUTES.contact}
			primary
			class="group hidden min-h-10 px-4 text-[0.9375rem] md:inline-flex"
		>
			{UI_TEXT.cta.primaryShort}
			<ArrowRight
				class="size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5 motion-reduce:transition-none"
				aria-hidden="true"
			/>
		</Pill>

		<!-- Mobile: call + menu -->
		<div class="ml-auto flex items-center gap-1 md:hidden">
			{#if company.phone}
				<Pill href={company.phone.href} primary class="px-4">{UI_TEXT.cta.call}</Pill>
			{/if}
			<button
				type="button"
				class="-mr-2 inline-flex size-11 items-center justify-center rounded-full focus-ring"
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
				class="w-full pt-2 pb-4 md:hidden"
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
							{#if active}<span aria-hidden="true" class="h-0.5 w-4 rounded-full bg-brand"
								></span>{/if}
							{item.text}
						</a>
					</li>
				{/each}
			</ul>
		{/if}
	</nav>
</GlassPanel>
