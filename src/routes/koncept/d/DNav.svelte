<!-- Floating pill navbar (after svelte-fluid.dev) with one pill that slides to the active or hovered link. -->
<script lang="ts">
	import { page } from '$app/state';
	import { KONCEPT_CONTENT as C } from '$lib/content/koncept';
	import { Menu, X } from '@lucide/svelte';

	const ITEMS = [
		{ text: 'Domov', href: '/koncept/d' },
		{ text: 'O nás', href: '/koncept/d/o-nas' },
		{ text: 'Služby', href: '/koncept/d/sluzby' },
		{ text: 'Galéria', href: '/koncept/d/galeria' },
		{ text: 'Kontakt', href: '/koncept/d/kontakt' }
	];

	let open = $state(false);
	const current = $derived(page.url.pathname);

	// Sliding pill: measure the target link and animate left/width with CSS.
	const links: HTMLAnchorElement[] = $state([]);
	let hovered = $state<number | null>(null);
	let fontsReady = $state(false);
	let pill = $state<{ left: number; width: number } | null>(null);
	const activeIndex = $derived(ITEMS.findIndex((i) => i.href === current));
	const targetIndex = $derived(hovered ?? activeIndex);

	$effect(() => {
		document.fonts.ready.then(() => (fontsReady = true));
	});

	$effect(() => {
		void fontsReady; // re-measure once web fonts change link widths
		const el = links[targetIndex];
		pill = el ? { left: el.offsetLeft, width: el.offsetWidth } : null;
	});

	const linkBase =
		'relative inline-flex min-h-11 items-center rounded-full px-4 text-base transition-colors duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary';
</script>

<header class="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:pt-6">
	<nav
		aria-label="Hlavná navigácia"
		class="mx-auto flex max-w-[1100px] flex-wrap items-center gap-2 rounded-[28px] border border-border bg-background/85 p-2 backdrop-blur-md"
	>
		<a href="/koncept/d" class="flex min-h-11 items-center gap-3 rounded-full pr-3 pl-2">
			<img src="/logo/graphicTransparent.png" alt="" width="42" height="28" />
			<span class="text-base font-semibold tracking-[-0.01em]">BKS</span>
		</a>

		<!-- Desktop links -->
		<ul
			class="relative mx-auto hidden items-center gap-1 md:flex"
			onmouseleave={() => (hovered = null)}
		>
			{#if pill}
				<span
					aria-hidden="true"
					class="absolute inset-y-0 rounded-full bg-card transition-[left,width] duration-300 ease-out motion-reduce:transition-none"
					style="left: {pill.left}px; width: {pill.width}px"
				></span>
			{/if}
			{#each ITEMS as item, i (item.href)}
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

		<a
			href={C.cta.href}
			class="hidden min-h-11 items-center rounded-full bg-brand px-5 text-base font-medium text-primary-foreground transition-colors duration-200 ease-out hover:bg-brand-hover md:inline-flex"
			>{C.cta.primaryShort}</a
		>

		<!-- Mobile: call + menu -->
		<div class="ml-auto flex items-center gap-1 md:hidden">
			<a
				href={C.contact.phoneHref}
				class="inline-flex min-h-11 items-center rounded-full bg-brand px-4 text-base font-medium text-primary-foreground"
				>{C.cta.call}</a
			>
			<button
				type="button"
				class="inline-flex size-11 items-center justify-center rounded-full"
				aria-expanded={open}
				aria-controls="mobile-menu"
				aria-label={open ? 'Zavrieť menu' : 'Otvoriť menu'}
				onclick={() => (open = !open)}
			>
				{#if open}<X class="size-6" />{:else}<Menu class="size-6" />{/if}
			</button>
		</div>

		{#if open}
			<ul id="mobile-menu" class="w-full pt-2 pb-2 md:hidden">
				{#each ITEMS as item (item.href)}
					{@const active = current === item.href}
					<li>
						<a
							href={item.href}
							aria-current={active ? 'page' : undefined}
							onclick={() => (open = false)}
							class="flex min-h-12 items-center rounded-full px-4 text-xl {active
								? 'bg-card text-foreground'
								: 'text-muted-foreground'}">{item.text}</a
						>
					</li>
				{/each}
			</ul>
		{/if}
	</nav>
</header>
