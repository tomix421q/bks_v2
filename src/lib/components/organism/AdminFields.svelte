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

<!-- Short fields sit two in a row from `sm`; long text and `wide` fields take the whole row. -->
<div class="grid gap-x-4 gap-y-3 sm:grid-cols-2">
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
			class={f.multiline || f.wide ? 'sm:col-span-2' : undefined}
		/>
	{/each}
</div>
