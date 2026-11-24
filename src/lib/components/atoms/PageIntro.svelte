<!-- Page header: the one display <h1> of the page plus an optional lead sentence. -->
<script lang="ts">
	let { title, lead }: { title: string; lead?: string } = $props();
</script>

<header class="page-container pt-32 md:pt-40">
	<h1 class="text-display max-w-[14ch] text-balance">{title}</h1>
	{#if lead}
		<p class="mt-6 max-w-[48ch] text-lg leading-relaxed text-muted-foreground md:text-xl">
			{lead}
		</p>
	{/if}
</header>
