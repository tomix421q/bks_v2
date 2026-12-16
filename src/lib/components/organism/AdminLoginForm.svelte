<!--
	Admin password form with a close cross, shared by the login dialog (AdminCorner) and the
	`/admin/login` page. It always posts to the login page's action, so it works without JS too.
	Close: `closeHref` renders a link (page), `onclose` a button (dialog).
-->
<script lang="ts">
	import { enhance } from '$app/forms';
	import type { SubmitFunction } from '@sveltejs/kit';
	import { X } from '@lucide/svelte';
	import { ADMIN_ROUTES, ADMIN_TEXT } from '$lib/content/admin';
	import { FIELD_INPUT_CLASS } from '$lib/components/atoms/field';
	import Button from '$lib/components/atoms/Button.svelte';

	type Props = {
		/** Error from a submit without JS (the page's `form.message`). */
		message?: string;
		closeHref?: string;
		onclose?: () => void;
		/** Heading level: `h1` on the page, `h2` in the dialog. */
		headingTag?: 'h1' | 'h2';
		/** Unique per instance, the dialog and the page can both be in the DOM. */
		id?: string;
	};

	let { message, closeHref, onclose, headingTag = 'h2', id = 'admin-login' }: Props = $props();

	const T = ADMIN_TEXT.login;
	let submitting = $state(false);
	let enhancedMessage = $state<string>();
	const error = $derived(enhancedMessage ?? message);

	const submit: SubmitFunction = () => {
		submitting = true;
		enhancedMessage = undefined;
		return async ({ result, update }) => {
			// Enter the admin with a full page load: the analytics script of the public pages
			// tracks client-side navigations, so it must not stay loaded inside the admin.
			if (result.type === 'redirect') {
				location.assign(result.location);
				return;
			}
			if (result.type === 'failure') enhancedMessage = String(result.data?.message ?? '');
			await update();
			submitting = false;
		};
	};

	const closeClass =
		'-mt-2 -mr-2 inline-flex size-11 shrink-0 items-center justify-center rounded-xs text-muted-foreground transition-colors duration-200 ease-out hover:bg-foreground/5 hover:text-foreground focus-ring motion-reduce:transition-none';
</script>

<form method="POST" action={ADMIN_ROUTES.login} use:enhance={submit}>
	<div class="flex items-start justify-between gap-4">
		<div>
			<svelte:element this={headingTag} class="font-display text-3xl font-medium"
				>{T.title}</svelte:element
			>
			<p class="mt-1 text-base text-muted-foreground">{T.lead}</p>
		</div>
		{#if closeHref}
			<a href={closeHref} class={closeClass} aria-label={ADMIN_TEXT.close}>
				<X class="size-5" aria-hidden="true" />
			</a>
		{:else if onclose}
			<button type="button" class={closeClass} aria-label={ADMIN_TEXT.close} onclick={onclose}>
				<X class="size-5" aria-hidden="true" />
			</button>
		{/if}
	</div>

	<label class="mt-6 block text-base font-medium" for="{id}-password">
		{T.password}
		<!-- The form is the only purpose of the dialog and the page. -->
		<!-- svelte-ignore a11y_autofocus -->
		<input
			id="{id}-password"
			name="password"
			type="password"
			autocomplete="current-password"
			required
			autofocus
			aria-invalid={error ? 'true' : undefined}
			aria-describedby={error ? `${id}-error` : undefined}
			class="{FIELD_INPUT_CLASS} rounded-xs! border-grout! bg-field!"
		/>
	</label>

	{#if error}
		<p id="{id}-error" role="alert" class="mt-3 text-sm text-destructive">{error}</p>
	{/if}

	<Button type="submit" variant="solid" class="mt-6 w-full" disabled={submitting}>{T.submit}</Button
	>
</form>
