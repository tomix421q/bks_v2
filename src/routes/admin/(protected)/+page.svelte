<!-- Rozcestník: entry page of the administration with a tile per section. -->
<script lang="ts">
	import { ExternalLink } from '@lucide/svelte';
	import { ADMIN_TEXT, ADMIN_TILES } from '$lib/content/admin';
	import { ROUTES, pageTitle } from '$lib/content/site';
	import Button from '$lib/components/atoms/Button.svelte';
</script>

<svelte:head>
	<title>{pageTitle(ADMIN_TEXT.title)}</title>
</svelte:head>

<header class="flex flex-wrap items-center justify-between gap-4">
	<h1 class="text-heading">{ADMIN_TEXT.title}</h1>
	<div class="flex flex-wrap items-center gap-2">
		<Button href={ROUTES.home} variant="glass" size="sm">
			{ADMIN_TEXT.viewSite}
			<ExternalLink class="size-4" aria-hidden="true" />
		</Button>
		<form method="POST" action="?/logout">
			<Button type="submit" variant="glass" size="sm">{ADMIN_TEXT.logout}</Button>
		</form>
	</div>
</header>

<ul class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
	{#each ADMIN_TILES as tile (tile.href)}
		<li>
			<a
				href={tile.href}
				class="flex h-full flex-col gap-4 rounded-md border border-border bg-surface p-6 focus-ring transition-colors duration-200 ease-out hover:border-muted-foreground/40 motion-reduce:transition-none"
			>
				<tile.icon class="size-8 text-primary" aria-hidden="true" />
				<span>
					<span class="block text-lg font-semibold">{tile.title}</span>
					<span class="mt-1 block text-base text-muted-foreground">{tile.description}</span>
				</span>
			</a>
		</li>
	{/each}
</ul>
