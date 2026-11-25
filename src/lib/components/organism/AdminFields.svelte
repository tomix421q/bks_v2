<!-- The fields of one admin form, described in content/admin.ts, with their values and errors. -->
<script lang="ts">
	import type { AdminFieldText } from '$lib/content/admin';
	import FormField from '$lib/components/atoms/FormField.svelte';

	let {
		idPrefix,
		fields,
		values,
		errors
	}: {
		/** Keeps ids unique when several forms on the page have the same fields. */
		idPrefix: string;
		fields: AdminFieldText[];
		values: Record<string, string>;
		errors: Record<string, string | undefined>;
	} = $props();
</script>

<div class="grid gap-5">
	{#each fields as f (f.name)}
		<FormField
			id="{idPrefix}-{f.name}"
			name={f.name}
			label={f.label}
			hint={f.hint}
			type={f.type}
			autocomplete={f.autocomplete}
			multiline={f.multiline}
			required={f.required}
			value={values[f.name] ?? ''}
			error={errors[f.name]}
		/>
	{/each}
</div>
