<script lang="ts">
	import { ADMIN_TEXT } from '$lib/content/admin';
	import { ROUTES, pageTitle } from '$lib/content/site';
	import AdminLoginForm from '$lib/components/organism/AdminLoginForm.svelte';

	let { form } = $props();
</script>

<svelte:head>
	<title>{pageTitle(ADMIN_TEXT.login.title)}</title>
</svelte:head>

<div class="mx-auto max-w-sm rounded-xs border border-grout bg-surface p-6 sm:mt-16">
	<AdminLoginForm message={form?.message} closeHref={ROUTES.home} headingTag="h1" />
</div>
