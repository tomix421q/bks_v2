<script lang="ts">
	let { title, lead }: { title: string; lead?: string } = $props();
</script>

<header class="mx-auto max-w-[1296px] px-4 pt-32 md:px-16 md:pt-40">
	<h1
		class="max-w-[14ch] text-[48px] leading-none font-medium tracking-[-0.05em] text-balance md:text-[96px]"
	>
		{title}
	</h1>
	{#if lead}
		<p class="mt-6 max-w-[48ch] text-lg leading-relaxed text-muted-foreground md:text-xl">
			{lead}
		</p>
	{/if}
</header>
