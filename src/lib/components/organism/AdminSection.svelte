<!-- Frame of one admin section: one header row (back arrow, icon, the page <h1>) and its content. -->
<script lang="ts">
	import type { Component, Snippet } from 'svelte';
	import { ArrowLeft } from '@lucide/svelte';
	import { ADMIN_ROUTES, ADMIN_TEXT } from '$lib/content/admin';
	import { pageTitle } from '$lib/content/site';

	let {
		title,
		subtitle,
		icon: Icon,
		children
	}: {
		title: string;
		/** Current tab of a section with tabs; goes into the browser title before the section. */
		subtitle?: string;
		icon?: Component<{ class?: string; 'aria-hidden'?: 'true' }>;
		children?: Snippet;
	} = $props();

	const head = $derived([subtitle, title, ADMIN_TEXT.title].filter(Boolean).join(' · '));
</script>

<svelte:head>
	<title>{pageTitle(head)}</title>
</svelte:head>

<header class="flex items-center gap-3">
	<a
		href={ADMIN_ROUTES.home}
		aria-label={ADMIN_TEXT.backToHome}
		title={ADMIN_TEXT.backToHome}
		class="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-background/85 shadow-sm focus-ring transition-colors duration-200 hover:bg-background motion-reduce:transition-none"
	>
		<ArrowLeft class="size-[1.125rem]" aria-hidden="true" />
	</a>
	{#if Icon}
		<Icon class="size-6 text-primary" aria-hidden="true" />
	{/if}
	<h1 class="text-xl font-semibold sm:text-2xl">{title}</h1>
</header>
<div class="mt-4">
	{#if children}
		{@render children()}
	{:else}
		<p class="text-muted-foreground">{ADMIN_TEXT.placeholder}</p>
	{/if}
</div>
