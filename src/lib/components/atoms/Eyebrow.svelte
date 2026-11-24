<!-- Small spaced-out label above a heading, led by a short brand-blue rule. -->
<script lang="ts">
	import { cn } from '$lib/utils';

	type Props = { text: string; as?: 'p' | 'h2' | 'span'; class?: string };

	let { text, as = 'p', class: className }: Props = $props();
</script>

<svelte:element
	this={as}
	class={cn(
		'inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.12em] text-muted-foreground uppercase sm:tracking-[0.18em]',
		className
	)}
>
	<span aria-hidden="true" class="h-px w-6 bg-brand"></span>
	{text}
</svelte:element>
