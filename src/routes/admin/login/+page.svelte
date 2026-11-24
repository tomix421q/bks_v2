<script lang="ts">
	import { enhance } from '$app/forms';
	import { ADMIN_TEXT } from '$lib/content/admin';
	import { pageTitle } from '$lib/content/site';
	import { FIELD_INPUT_CLASS } from '$lib/components/atoms/field';
	import Button from '$lib/components/atoms/Button.svelte';

	let { form } = $props();

	const T = ADMIN_TEXT.login;
	let submitting = $state(false);
</script>

<svelte:head>
	<title>{pageTitle(T.title)}</title>
</svelte:head>

<div class="mx-auto max-w-sm pt-8 sm:pt-16">
	<h1 class="text-heading">{T.title}</h1>
	<p class="mt-2 text-muted-foreground">{T.lead}</p>

	<form
		method="POST"
		class="mt-8 rounded-md bg-surface p-6"
		use:enhance={() => {
			submitting = true;
			return async ({ update }) => {
				await update();
				submitting = false;
			};
		}}
	>
		<label class="block text-base font-medium" for="password">
			{T.password}
			<input
				id="password"
				name="password"
				type="password"
				autocomplete="current-password"
				required
				aria-invalid={form?.message ? 'true' : undefined}
				aria-describedby={form?.message ? 'login-error' : undefined}
				class={FIELD_INPUT_CLASS}
			/>
		</label>

		{#if form?.message}
			<p id="login-error" role="alert" class="mt-3 text-sm text-destructive">{form.message}</p>
		{/if}

		<Button type="submit" class="mt-6 w-full" disabled={submitting}>{T.submit}</Button>
	</form>
</div>
