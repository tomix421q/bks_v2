<!-- Frame of one admin section: back link to the Rozcestník, the page <h1> and its content. -->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import { ArrowLeft } from '@lucide/svelte';
	import { ADMIN_ROUTES, ADMIN_TEXT } from '$lib/content/admin';
	import { pageTitle } from '$lib/content/site';

	let {
		title,
		subtitle,
		children
	}: {
		title: string;
		/** Current tab of a section with tabs; goes into the browser title before the section. */
		subtitle?: string;
		children?: Snippet;
	} = $props();

	const head = $derived([subtitle, title, ADMIN_TEXT.title].filter(Boolean).join(' · '));
</script>

<svelte:head>
	<title>{pageTitle(head)}</title>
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
