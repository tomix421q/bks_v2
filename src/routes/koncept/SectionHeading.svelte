<script lang="ts">
	import { cn } from '$lib/utils';

	let {
		title,
		lead,
		link,
		class: className
	}: {
		title: string;
		lead?: string;
		link?: { href: string; label: string };
		class?: string;
	} = $props();
</script>

<div class={cn('flex flex-wrap items-end justify-between gap-x-8 gap-y-4', className)}>
	<div>
		<h2 class="text-[28px] leading-[1.15] font-bold tracking-[-0.015em] md:text-[40px]">
			{title}
		</h2>
		{#if lead}
			<p class="mt-3 max-w-[65ch] text-base leading-relaxed text-muted-foreground md:text-lg">
				{lead}
			</p>
		{/if}
	</div>
	{#if link}
		<a
			href={link.href}
			class="inline-flex min-h-11 items-center text-base font-semibold text-primary underline-offset-4 hover:underline"
			>{link.label} →</a
		>
	{/if}
</div>
