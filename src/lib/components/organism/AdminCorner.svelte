<!--
	Owner's way into the administration from the public site (as on behzubrohlava).
	Logged out: an invisible 16 px trigger in the top-left corner that opens the login dialog; it
	shows up on keyboard focus. Without JS it is a plain link to the login page.
	Logged in: a green open lock in the same corner leads back to the Rozcestník, so the owner
	always knows the session is on.
-->
<script lang="ts">
	import { LockOpen } from '@lucide/svelte';
	import { ADMIN_ROUTES, ADMIN_TEXT } from '$lib/content/admin';
	import GlassPanel from '$lib/components/atoms/GlassPanel.svelte';
	import AdminLoginForm from './AdminLoginForm.svelte';

	let { isAdmin }: { isAdmin: boolean } = $props();

	let dialog: HTMLDialogElement | undefined = $state();

	function open(event: MouseEvent) {
		if (!dialog) return;
		event.preventDefault();
		dialog.showModal();
	}

	const close = () => dialog?.close();

	// A click on the backdrop lands on the dialog element itself, not on its content.
	function closeOnBackdrop(event: MouseEvent) {
		if (event.target === dialog) close();
	}
</script>

{#if isAdmin}
	<GlassPanel
		as="a"
		href={ADMIN_ROUTES.home}
		data-sveltekit-reload
		aria-label={ADMIN_TEXT.title}
		class="fixed top-0 left-0 z-60 inline-flex size-9 items-center justify-center rounded-none rounded-br-2xl text-success focus-ring"
	>
		<LockOpen class="size-4" aria-hidden="true" />
	</GlassPanel>
{:else}
	<a
		href={ADMIN_ROUTES.login}
		data-sveltekit-reload
		rel="nofollow"
		onclick={open}
		class="fixed top-0 left-0 z-60 size-4 bg-foreground opacity-0 outline-none hover:opacity-20 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring"
	>
		<span class="sr-only">{ADMIN_TEXT.title}</span>
	</a>

	<!-- The click only closes on the backdrop; Escape closes the dialog natively. -->
	<dialog
		bind:this={dialog}
		onclick={closeOnBackdrop}
		class="m-auto w-[calc(100%-2rem)] max-w-sm rounded-3xl glass p-6 text-foreground glass-strong backdrop:bg-foreground/30 backdrop:backdrop-blur-sm"
	>
		<AdminLoginForm onclose={close} id="admin-login-dialog" />
	</dialog>
{/if}
