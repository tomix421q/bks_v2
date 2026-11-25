<!--
	„Texty a služby“ split into tabs by the public page the texts appear on (Úvod, Služby, O nás),
	so the owner finds the text to change without scrolling through all of them. Each tab is its
	own page, the tabs are plain links and work without JS.
-->
<script lang="ts">
	import { page } from '$app/state';
	import { ADMIN_SECTIONS, ADMIN_TEXTS_TABS as T } from '$lib/content/admin';
	import AdminSection from '$lib/components/organism/AdminSection.svelte';

	let { children } = $props();

	const current = $derived(T.tabs.find((tab) => tab.href === page.url.pathname));
</script>

<AdminSection
	title={ADMIN_SECTIONS.texts.title}
	subtitle={current?.title}
	icon={ADMIN_SECTIONS.texts.icon}
>
	<nav aria-label={T.label} class="mb-4 overflow-x-auto">
		<ul class="flex gap-1 rounded-full border border-border bg-surface p-1 sm:inline-flex">
			{#each T.tabs as tab (tab.href)}
				{@const active = tab === current}
				<li class="flex-1 sm:flex-none">
					<a
						href={tab.href}
						aria-current={active ? 'page' : undefined}
						class={[
							'flex min-h-10 items-center justify-center rounded-full px-5 text-[0.9375rem] font-medium whitespace-nowrap focus-ring transition-colors duration-200 ease-out motion-reduce:transition-none',
							active
								? 'bg-primary text-primary-foreground'
								: 'text-muted-foreground hover:bg-foreground/5 hover:text-foreground'
						]}>{tab.title}</a
					>
				</li>
			{/each}
		</ul>
	</nav>
	{@render children()}
</AdminSection>
