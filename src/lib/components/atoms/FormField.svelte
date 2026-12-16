<!--
	Labelled text input or textarea with an optional hint and a field error, used by the admin
	forms. The error is announced and linked to the input through aria-describedby.
-->
<script lang="ts">
	import type { HTMLInputAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils';
	import { FIELD_INPUT_CLASS } from './field';

	type Props = {
		/** Unique in the page; `name` alone is not, several list items share it. */
		id: string;
		name: string;
		label: string;
		value: string;
		error?: string;
		hint?: string;
		multiline?: boolean;
		rows?: number;
		required?: boolean;
		/** Adds a visual asterisk after the label (hidden from screen readers, `required` is announced). */
		requiredMark?: boolean;
		type?: 'text' | 'email' | 'tel' | 'url';
		autocomplete?: HTMLInputAttributes['autocomplete'];
		class?: string;
	};

	let {
		id,
		name,
		label,
		value,
		error,
		hint,
		multiline = false,
		rows = 3,
		required = false,
		requiredMark = false,
		type = 'text',
		autocomplete,
		class: className
	}: Props = $props();

	const hintId = $derived(`${id}-hint`);
	const errorId = $derived(`${id}-error`);
	const describedby = $derived(
		[hint && hintId, error && errorId].filter(Boolean).join(' ') || undefined
	);
</script>

<div class={className}>
	<label class="block text-sm font-medium" for={id}
		>{label}{#if requiredMark}<span aria-hidden="true">&nbsp;*</span>{/if}</label
	>
	{#if multiline}
		<textarea
			{id}
			{name}
			{rows}
			{value}
			{required}
			aria-invalid={error ? 'true' : undefined}
			aria-describedby={describedby}
			class={cn(FIELD_INPUT_CLASS, 'mt-1 min-h-12 rounded-xs border-grout bg-field py-2.5')}
		></textarea>
	{:else}
		<input
			{id}
			{name}
			{type}
			{value}
			{required}
			{autocomplete}
			aria-invalid={error ? 'true' : undefined}
			aria-describedby={describedby}
			class={cn(FIELD_INPUT_CLASS, 'mt-1 min-h-12 rounded-xs border-grout bg-field')}
		/>
	{/if}
	{#if hint}
		<p id={hintId} class="mt-1 text-xs text-muted-foreground">{hint}</p>
	{/if}
	{#if error}
		<p id={errorId} role="alert" class="mt-1 text-sm text-destructive">{error}</p>
	{/if}
</div>
