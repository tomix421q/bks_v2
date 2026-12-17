<!-- Rozcestník: entry page of the administration with a compact tile per section. -->
<script lang="ts">
	import { ChartColumn, ChevronRight, ExternalLink, LogOut } from '@lucide/svelte';
	import { ADMIN_TEXT, ADMIN_TILES } from '$lib/content/admin';
	import { ROUTES, pageTitle } from '$lib/content/site';
	import Button from '$lib/components/atoms/Button.svelte';

	let { data } = $props();
</script>

<svelte:head>
	<title>{pageTitle(ADMIN_TEXT.title)}</title>
</svelte:head>

<header class="flex flex-wrap items-center justify-between gap-3">
	<h1 class="font-display text-3xl font-medium">{ADMIN_TEXT.title}</h1>
	<div class="flex flex-wrap items-center gap-x-4 gap-y-2">
		{#if data.analyticsUrl}
			<Button
				href={data.analyticsUrl}
				target="_blank"
				rel="noopener noreferrer"
				variant="line"
				class="gap-2"
			>
				<ChartColumn class="size-4" aria-hidden="true" />
				{ADMIN_TEXT.analytics}
			</Button>
		{/if}
		<Button href={ROUTES.home} variant="line" class="gap-2">
			{ADMIN_TEXT.viewSite}
			<ExternalLink class="size-4" aria-hidden="true" />
		</Button>
		<form method="POST" action="?/logout">
			<Button type="submit" variant="line" class="gap-2">
				<LogOut class="size-4" aria-hidden="true" />
				{ADMIN_TEXT.logout}
			</Button>
		</form>
	</div>
</header>

<ul class="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
	{#each ADMIN_TILES as tile (tile.href)}
		<li>
			<a
				href={tile.href}
				class="group flex h-full min-h-16 items-center gap-3 rounded-xs border border-grout bg-surface p-3 focus-ring transition-colors duration-200 ease-out hover:bg-background motion-reduce:transition-none"
			>
				<span
					class="flex size-11 shrink-0 items-center justify-center rounded-xs bg-background text-primary"
				>
					<tile.icon class="size-6" aria-hidden="true" />
				</span>
				<span class="min-w-0 flex-1">
					<span class="block text-base leading-tight font-semibold">{tile.title}</span>
					<span class="block text-sm text-muted-foreground">{tile.description}</span>
				</span>
				<ChevronRight
					class="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
					aria-hidden="true"
				/>
			</a>
		</li>
	{/each}
</ul>
