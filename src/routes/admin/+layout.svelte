<!-- Admin shell: no public header and footer, kept out of search engines. -->
<script lang="ts">
	let { children } = $props();
</script>

<svelte:head>
	<meta name="robots" content="noindex, nofollow" />
</svelte:head>

<main class="page-container py-8 sm:py-12">
	{@render children()}
</main>
