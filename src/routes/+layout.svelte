<script lang="ts">
	import '../lib/style/layout.css';
	import favicon from '$lib/assets/tiler.png';
	import NavBar from '$lib/components/organism/NavBar.svelte';
	import * as Carousel from '$lib/components/ui/carousel/index.js';
	import Autoplay from 'embla-carousel-autoplay';
	import { page } from '$app/state';

	let { children } = $props();

	// Static design concepts render their own full page without the background carousel.
	const isConcept = $derived(page.url.pathname.startsWith('/koncept'));
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

{#if isConcept}
	<!-- Concept D has its own navbar (src/routes/koncept/d/DNav.svelte). -->
	{#if !page.url.pathname.startsWith('/koncept/d')}
		<header class="sticky top-0 z-50 w-full">
			<NavBar activePath="/" />
		</header>
	{/if}
	{@render children()}
{:else}
	<!-- Carousel -->
	<div class="pointer-events-none fixed inset-0 -z-10 h-screen w-screen overflow-hidden">
		<Carousel.Root
			class="h-full w-full"
			plugins={[
				Autoplay({
					delay: 5000,
					stopOnFocusIn: false,
					stopOnInteraction: false
				})
			]}
		>
			<Carousel.Content class="h-screen ">
				<Carousel.Item
					><img
						src="./home/desktopWall1.jpg"
						alt="carousel 1"
						class=" h-screen! w-screen px-0"
					/></Carousel.Item
				>
				<Carousel.Item
					><img
						src="./home/desktopWall2.jpg"
						alt="carousel 2"
						class="h-screen! w-screen px-0"
						loading="lazy"
					/></Carousel.Item
				>
				<!-- <Carousel.Item><img src="./home/mobileWall1.jpg" alt="carousel 3" loading="lazy"></Carousel.Item> -->
			</Carousel.Content>
			<!-- <Carousel.Previous />
		<Carousel.Next /> -->
		</Carousel.Root>
		<div class="absolute inset-0 bg-black/20"></div>
	</div>

	<!--  -->
	<!-- Content -->
	<div class="relative min-h-screen">
		<header class="sticky top-0 z-50 w-full">
			<NavBar />
		</header>

		<main class="z-10 mt-28 min-h-screen px-2 md:px-4">
			{@render children()}
		</main>

		<div class="mt-64 mb-auto w-full bg-background/50 p-6">created</div>
	</div>
{/if}
