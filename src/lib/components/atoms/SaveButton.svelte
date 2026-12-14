<!--
	Submit button that shows the save in progress and confirms it; pair it with saveStatus() on
	the form (after behzubrohlava). All three labels share one grid cell, so the button keeps the
	width of the longest and never jumps. Screen readers hear the result through a status region.
-->
<script lang="ts">
	import { Check, LoaderCircle } from '@lucide/svelte';
	import { ADMIN_TEXT } from '$lib/content/admin';
	import type { SaveStatus } from '$lib/utils/saveStatus.svelte';
	import Button from './Button.svelte';

	let {
		status,
		label = ADMIN_TEXT.save.idle,
		form,
		size = 'sm',
		class: className
	}: {
		status: SaveStatus;
		label?: string;
		/** Id of the form, when the button sits outside it. */
		form?: string;
		size?: 'xs' | 'sm';
		class?: string;
	} = $props();

	const T = ADMIN_TEXT.save;
	const shown = (s: SaveStatus) => (status === s ? '' : 'invisible');
</script>

<Button
	type="submit"
	variant="solid"
	{size}
	{form}
	disabled={status === 'saving'}
	data-save-button
	class={className}
>
	<span class="grid">
		<span class="col-start-1 row-start-1 {shown('idle')}" aria-hidden={status !== 'idle'}>
			{label}
		</span>
		<span
			class="col-start-1 row-start-1 inline-flex items-center justify-center gap-1.5 {shown(
				'saving'
			)}"
			aria-hidden={status !== 'saving'}
		>
			<LoaderCircle class="size-4 motion-safe:animate-spin" aria-hidden="true" />
			{T.saving}
		</span>
		<span
			class="col-start-1 row-start-1 inline-flex items-center justify-center gap-1.5 {shown(
				'saved'
			)}"
			aria-hidden={status !== 'saved'}
		>
			<Check class="size-4" aria-hidden="true" />
			{T.saved}
		</span>
	</span>
</Button>

<span class="sr-only" role="status">
	{status === 'saving' ? T.saving : status === 'saved' ? T.saved : ''}
</span>
