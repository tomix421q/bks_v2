<!-- Frame of one admin section: back link to the Rozcestník, the page <h1> and its content. -->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import { ArrowLeft } from '@lucide/svelte';
	import { ADMIN_ROUTES, ADMIN_TEXT } from '$lib/content/admin';
	import { pageTitle } from '$lib/content/site';

	let { title, children }: { title: string; children?: Snippet } = $props();
</script>

<svelte:head>
	<title>{pageTitle(`${title} · ${ADMIN_TEXT.title}`)}</title>
</svelte:head>

<a
	href={ADMIN_ROUTES.home}
	class="inline-flex min-h-11 items-center gap-2 text-base text-muted-foreground focus-ring hover:text-foreground"
>
	<ArrowLeft class="size-4" aria-hidden="true" />
	{ADMIN_TEXT.backToHome}
</a>
<h1 class="mt-4 text-heading">{title}</h1>
<div class="mt-8">
	{#if children}
		{@render children()}
	{:else}
		<p class="text-muted-foreground">{ADMIN_TEXT.placeholder}</p>
	{/if}
</div>
