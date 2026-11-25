<!--
	Compact drop-zone style file picker: a dashed box with an icon, a title and a one-line hint or
	the picked file names. The real <input type="file"> sits inside the label, so it works without
	JS and by keyboard (the box shows the focus ring).
-->
<script lang="ts">
	import type { Component } from 'svelte';
	import { cn } from '$lib/utils';

	type Props = {
		id: string;
		name: string;
		label: string;
		hint: string;
		accept: string;
		icon: Component<{ class?: string; 'aria-hidden'?: 'true' }>;
		multiple?: boolean;
		required?: boolean;
		disabled?: boolean;
		error?: string;
		/** Shown instead of the hint once files are picked; defaults to the file names. */
		picked?: (files: File[]) => string;
		input?: HTMLInputElement;
		class?: string;
	};

	let {
		id,
		name,
		label,
		hint,
		accept,
		icon: Icon,
		multiple = false,
		required = false,
		disabled = false,
		error,
		picked,
		input = $bindable(),
		class: className
	}: Props = $props();

	let files = $state<File[]>([]);
	const errorId = $derived(`${id}-error`);
	const summary = $derived(
		files.length ? (picked ? picked(files) : files.map((f) => f.name).join(', ')) : hint
	);

	const sync = () => (files = Array.from(input?.files ?? []));

	// A form reset (after a saved upload) clears the input without a change event.
	$effect(() => {
		const form = input?.form;
		const clear = () => (files = []);
		form?.addEventListener('reset', clear);
		return () => form?.removeEventListener('reset', clear);
	});
</script>

<div class={className}>
	<label
		for={id}
		class={cn(
			'flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-input bg-background/60 p-3 transition-colors duration-200 hover:border-muted-foreground/60 hover:bg-background has-focus-visible:border-ring has-focus-visible:ring-3 has-focus-visible:ring-ring/30 motion-reduce:transition-none',
			error && 'border-destructive',
			disabled && 'pointer-events-none opacity-60'
		)}
	>
		<span
			class="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"
		>
			<Icon class="size-5" aria-hidden="true" />
		</span>
		<span class="min-w-0">
			<span class="block text-sm font-medium">{label}</span>
			<span class="block truncate text-xs text-muted-foreground">{summary}</span>
		</span>
		<input
			bind:this={input}
			{id}
			{name}
			{multiple}
			{required}
			{disabled}
			{accept}
			type="file"
			onchange={sync}
			aria-invalid={error ? 'true' : undefined}
			aria-describedby={error ? errorId : undefined}
			class="sr-only"
		/>
	</label>
	{#if error}
		<p id={errorId} role="alert" class="mt-1 text-sm text-destructive">{error}</p>
	{/if}
</div>
