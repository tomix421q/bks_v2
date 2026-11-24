<!--
	Owner's way into the administration from the public site.
	Logged out: an invisible 16 px link in the top-left corner (above the header) to the login page;
	it shows up on keyboard focus. Logged in: a visible button back to the Rozcestník, so the owner
	always knows the session is on.
-->
<script lang="ts">
	import { LockOpen } from '@lucide/svelte';
	import { ADMIN_ROUTES, ADMIN_TEXT } from '$lib/content/admin';
	import GlassPanel from '$lib/components/atoms/GlassPanel.svelte';

	let { isAdmin }: { isAdmin: boolean } = $props();
</script>

{#if isAdmin}
	<GlassPanel
		as="a"
		href={ADMIN_ROUTES.home}
		class="fixed bottom-4 left-4 z-60 inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-base font-medium text-primary focus-ring"
	>
		<LockOpen class="size-4" aria-hidden="true" />
		{ADMIN_TEXT.title}
	</GlassPanel>
{:else}
	<a
		href={ADMIN_ROUTES.login}
		rel="nofollow"
		class="fixed top-0 left-0 z-60 size-4 bg-foreground opacity-0 outline-none hover:opacity-20 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring"
	>
		<span class="sr-only">{ADMIN_TEXT.title}</span>
	</a>
{/if}
