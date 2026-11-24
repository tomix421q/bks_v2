<!--
	Floating navbar (after svelte-fluid.dev): text links and one pill that slides to the active,
	hovered or focused link. Without JS the active link gets a static background.
-->
<script lang="ts">
	import { page } from '$app/state';
	import { afterNavigate } from '$app/navigation';
	import { slide } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import { prefersReducedMotion } from 'svelte/motion';
	import Menu from '@lucide/svelte/icons/menu';
	import X from '@lucide/svelte/icons/x';
	import { COMPANY, NAV_ITEMS, ROUTES, UI_TEXT, type CompanyInfo } from '$lib/content/site';
	import GlassPanel from '$lib/components/atoms/GlassPanel.svelte';
	import Pill from '$lib/components/atoms/Pill.svelte';

	let { company }: { company: CompanyInfo } = $props();

	let open = $state(false);
	afterNavigate(() => (open = false));

	const isActive = (href: string) =>
		href === ROUTES.home ? page.url.pathname === href : page.url.pathname.startsWith(href);
	const activeIndex = $derived(NAV_ITEMS.findIndex((i) => isActive(i.href)));

	// Sliding pill: measure the target link and animate left/width with CSS.
	const links: HTMLAnchorElement[] = $state([]);
	let hovered = $state<number | null>(null);
	let layoutVersion = $state(0); // bumped when fonts load or the window resizes
	let pill = $state<{ left: number; width: number } | null>(null);
	const targetIndex = $derived(hovered ?? activeIndex);

	$effect(() => {
		document.fonts.ready.then(() => layoutVersion++);
	});

	$effect(() => {
		void layoutVersion;
		const el = links[targetIndex];
		pill = el?.offsetWidth ? { left: el.offsetLeft, width: el.offsetWidth } : null;
	});

	const linkBase =
		'focus-ring relative inline-flex min-h-11 items-center rounded-full px-4 text-base transition-colors duration-200 ease-out';
</script>

<svelte:window
	onresize={() => layoutVersion++}
	onkeydown={(e) => {
		if (e.key === 'Escape') open = false;
	}}
/>

<!-- Own view-transition name: the header stays still while the page crossfades. -->
<header class="fixed inset-x-0 top-0 z-50 px-4 pt-4 [view-transition-name:site-header] md:pt-6">
	<GlassPanel
		as="nav"
		aria-label={UI_TEXT.nav.label}
		class="mx-auto flex max-w-[1100px] flex-wrap items-center gap-2 rounded-[28px] p-2"
	>
		<a
			href={ROUTES.home}
			aria-label={UI_TEXT.nav.home}
			class="flex min-h-11 items-center gap-3 rounded-full pr-3 pl-2 focus-ring"
		>
			<img src="/logo/graphicTransparent.png" alt="" width="42" height="28" />
			<span class="text-base font-semibold tracking-[-0.01em]">{COMPANY.shortName}</span>
		</a>

		<!-- Desktop links -->
		<ul
			class="relative mx-auto hidden items-center gap-1 md:flex"
			onmouseleave={() => (hovered = null)}
		>
			{#if pill}
				<li
					aria-hidden="true"
					class="absolute inset-y-0 rounded-full bg-card transition-[left,width] duration-300 ease-out motion-reduce:transition-none"
					style="left: {pill.left}px; width: {pill.width}px"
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
						class="{linkBase} {active && !pill ? 'bg-card' : ''} {i === targetIndex
							? 'text-foreground'
							: 'text-muted-foreground hover:text-foreground'}">{item.text}</a
					>
				</li>
			{/each}
		</ul>

		<Pill href={ROUTES.contact} primary class="hidden md:inline-flex">
			{UI_TEXT.cta.primaryShort}
		</Pill>

		<!-- Mobile: call + menu -->
		<div class="ml-auto flex items-center gap-1 md:hidden">
			{#if company.phone}
				<Pill href={company.phone.href} primary class="px-4">{UI_TEXT.cta.call}</Pill>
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
				class="w-full py-2 md:hidden"
				transition:slide={{ duration: prefersReducedMotion.current ? 0 : 300, easing: cubicOut }}
			>
				{#each NAV_ITEMS as item, i (item.href)}
					{@const active = i === activeIndex}
					<li>
						<a
							href={item.href}
							aria-current={active ? 'page' : undefined}
							class="flex min-h-12 items-center rounded-full px-4 text-xl focus-ring {active
								? 'bg-card text-foreground'
								: 'text-muted-foreground'}">{item.text}</a
						>
					</li>
				{/each}
			</ul>
		{/if}
	</GlassPanel>
</header>
