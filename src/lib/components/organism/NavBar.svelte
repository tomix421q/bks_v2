<script lang="ts">
	import { HandCoins, House, icons, Images, PhoneCall, UserRoundSearch } from '@lucide/svelte';
	import Button from '../ui/button/button.svelte';
	import { page } from '$app/state';
	import { crossfade } from 'svelte/transition';
	import { cubicInOut } from 'svelte/easing';

	// activePath overrides the URL match (used by /koncept previews to highlight "Domov").
	let { activePath }: { activePath?: string } = $props();
	const currentPath = $derived(activePath ?? page.url.pathname);

	// vars
	const [send, receive] = crossfade({
		duration: 350,
		easing: cubicInOut
	});

	const NAVBAR_CONF = [
		{
			text: 'Domov',
			icon: House,
			href: '/'
		},
		{
			text: 'O Nas',
			icon: UserRoundSearch,
			href: '/about'
		},
		{
			text: 'Nase sluzby',
			icon: HandCoins,
			href: '/services'
		},
		{
			text: 'Galeria',
			icon: Images,
			href: '/gallery'
		},
		{
			text: 'Kontakt',
			icon: PhoneCall,
			href: '/contact'
		}
	];
</script>

<main class="fixed top-0 right-0 left-0 z-50 flex justify-between p-5 text-secondary">
	<div>
		<a href="/" class="rounded-2xl">
			<img
				src="/logo/graphicTransparent.png"
				alt="logo"
				class="rounded-lg bg-black/20 shadow-2xl backdrop-blur-xs backdrop:shadow-2xl"
				width="64"
			/>
		</a>
	</div>
	<ul class="flex rounded-lg bg-black/20 shadow-2xl backdrop-blur-xs backdrop:shadow-2xl">
		{#each NAVBAR_CONF as item, i (item.href)}
			{@const Icon = item.icon}
			{@const IsActive = currentPath === item.href}

			<li
				class="relative flex animate-in items-center px-4 duration-500 fill-mode-backwards fade-in slide-in-from-top"
				style="animation-delay: {i * 130}ms;"
			>
				<!-- crossfade/float pill -->
				{#if IsActive}
					<div
						in:receive={{ key: 'active-pill' }}
						out:send={{ key: 'active-pill' }}
						class="absolute inset-0 z-40 h-auto rounded-lg border-1 border-primary bg-gradient-to-br from-primary/60 to-primary/30"
					></div>
				{/if}

				<Button
					href={item.href}
					variant="ghost"
					size="lg"
					class="group z-50 h-full! w-full cursor-pointer bg-transparent! px-4! text-sm transition-colors hover:text-white! md:text-xl"
				>
					<Icon
						class="size-8 transition-transform group-hover:scale-110 group-active:scale-90 group-active:rotate-12 "
					/>
					<p>{item.text}</p>
				</Button>
			</li>
		{/each}
	</ul>
</main>
