<!--
	Mobile dock (direction Lesk, spec P4): the main action (and a call tile) within thumb reach.
	On a page with a hero (`[data-hero]`) it appears once the hero has left the screen, elsewhere
	after the first screen of scrolling. It steps aside while the menu (root attribute
	`data-menu-open`) or the lightbox (an open <dialog>) is shown, and on desktop it is gone.
-->
<script lang="ts">
	import { page } from '$app/state';
	import Phone from '@lucide/svelte/icons/phone';
	import { ROUTES, UI_TEXT, type CompanyInfo } from '$lib/content/site';
	import Button from '$lib/components/atoms/Button.svelte';

	let { company }: { company: CompanyInfo } = $props();

	let pastHero = $state(false);
	// The footer carries the same action, so the dock steps aside while it is on screen.
	let atClosing = $state(false);
	// On the contact page the form is the action itself, so the dock would only repeat it.
	const visible = $derived(pastHero && !atClosing && page.url.pathname !== ROUTES.contact);

	// Re-run on every navigation: the new page may or may not have a hero or a closing block.
	$effect(() => {
		void page.url.pathname;
		atClosing = false;
		const closing = document.querySelector('[data-closing]');
		const closingIo = closing && new IntersectionObserver(([e]) => (atClosing = e.isIntersecting));
		if (closing) closingIo?.observe(closing);

		const hero = document.querySelector('[data-hero]');
		if (hero) {
			const io = new IntersectionObserver(([e]) => (pastHero = !e.isIntersecting), {
				// The hero's own actions must be well off screen first, so the two never show together.
				rootMargin: '0px 0px -70% 0px'
			});
			io.observe(hero);
			return () => {
				io.disconnect();
				closingIo?.disconnect();
			};
		}
		const onScroll = () => (pastHero = scrollY > innerHeight);
		onScroll();
		addEventListener('scroll', onScroll, { passive: true });
		return () => {
			removeEventListener('scroll', onScroll);
			closingIo?.disconnect();
		};
	});
</script>

<div class="dock" class:on={visible} inert={!visible}>
	<Button variant="tile" size="wide" href={ROUTES.contact}>{UI_TEXT.cta.primary}</Button>
	{#if company.phone}
		<a href={company.phone.href} class="call glaze">
			<Phone aria-hidden="true" class="size-5" />
			<span class="sr-only">{UI_TEXT.cta.call}</span>
		</a>
	{/if}
</div>

<style>
	.dock {
		position: fixed;
		inset-inline: var(--pad, 1.25rem);
		bottom: calc(0.75rem + env(safe-area-inset-bottom));
		z-index: 20;
		display: flex;
		gap: 3px;
		border-radius: 2px;
		background: var(--background);
		box-shadow: 0 14px 30px -14px oklch(0.3 0.1 264 / 0.55);
		translate: 0 calc(100% + 1.5rem);
		transition: translate 0.45s var(--ease-out-expo);
	}
	.dock.on {
		translate: 0 0;
	}
	.dock :global(.tile) {
		flex: 1;
	}
	.call {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 3.5rem;
		height: 3.5rem;
		/* A stone tile with a blue icon: a second, quieter action next to the blue quote tile. */
		color: var(--brand);
	}
	.call:focus-visible {
		outline: 2px solid var(--brand);
		outline-offset: 3px;
	}
	:global(:root[data-menu-open]) .dock,
	:global(:root:has(dialog[open])) .dock {
		translate: 0 calc(100% + 1.5rem);
	}
	@media (prefers-reduced-motion: reduce) {
		.dock {
			transition: none;
		}
	}
	@media (min-width: 900px) {
		.dock {
			display: none;
		}
	}
</style>
