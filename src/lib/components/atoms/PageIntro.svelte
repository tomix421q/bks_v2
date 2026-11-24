<!-- Page header: the one display <h1> of the page plus an optional lead sentence. -->
<script lang="ts">
	let { title, lead }: { title: string; lead?: string } = $props();
</script>

<!-- Entrance: the h1 only slides (never fades, it is the LCP element), the lead follows. -->
<header class="page-container pt-intro">
	<h1 class="max-w-[14ch] text-display motion-safe:animate-rise">{title}</h1>
	{#if lead}
		<p
			class="mt-6 max-w-[48ch] text-lead text-muted-foreground motion-safe:animate-rise-fade motion-safe:[animation-delay:120ms]"
		>
			{lead}
		</p>
	{/if}
</header>
