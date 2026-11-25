<!--
	One ordered list of the „Texty a služby“ page (facts, services or extra services). Every item
	is its own form with Save, then move up/down and Delete, then a form to add a new item at the
	end. Move and Delete post a separate small form (linked by the `form` attribute), so they never
	reset text the owner typed into the item but has not saved yet.
	Plain form actions, so it all works without JS; with JS saving shows „Ukladám… / Uložené“.
-->
<script lang="ts">
	import { enhance } from '$app/forms';
	import { ArrowDown, ArrowUp, Trash2 } from '@lucide/svelte';
	import { ADMIN_LIST_TEXT as T, type AdminListKind, type AdminListText } from '$lib/content/admin';
	import { FORM_KEYS, formState, type AdminFormAnswer } from '$lib/utils/adminForm';
	import { saveStatus } from '$lib/utils/saveStatus.svelte';
	import AdminPanel from '$lib/components/atoms/AdminPanel.svelte';
	import SaveButton from '$lib/components/atoms/SaveButton.svelte';
	import AdminFields from './AdminFields.svelte';

	type Item = { id: number } & Record<string, string | number>;

	let {
		kind,
		text,
		items,
		answer
	}: {
		kind: AdminListKind;
		text: AdminListText;
		items: Item[];
		answer: AdminFormAnswer | null | undefined;
	} = $props();

	const save = saveStatus();

	const emptyValues = $derived(Object.fromEntries(text.fields.map((f) => [f.name, ''])));
	const storedValues = (item: Item) =>
		Object.fromEntries(text.fields.map((f) => [f.name, String(item[f.name] ?? '')]));

	const newKey = $derived(FORM_KEYS.add(kind));
	const added = $derived(formState(answer, newKey, emptyValues));

	function confirmDelete(event: MouseEvent) {
		if (!confirm(T.confirmDelete)) event.preventDefault();
	}

	const ACTIONS = [
		{ action: '?/moveItem', direction: 'up', label: T.moveUp, icon: ArrowUp },
		{ action: '?/moveItem', direction: 'down', label: T.moveDown, icon: ArrowDown },
		{ action: '?/deleteItem', direction: undefined, label: T.delete, icon: Trash2 }
	] as const;

	const disabled = (direction: string | undefined, i: number) =>
		(direction === 'up' && i === 0) || (direction === 'down' && i === items.length - 1);
</script>

<AdminPanel heading={text.heading} lead={text.lead}>
	{#if items.length}
		<ol class="grid gap-4">
			{#each items as item, i (item.id)}
				{@const key = FORM_KEYS.item(kind, item.id)}
				{@const actionsForm = `${key}-actions`}
				{@const state = formState(answer, key, storedValues(item))}
				{@const name = `${text.itemName} ${i + 1}`}
				<li class="rounded-md border border-border bg-background/60 p-4">
					<form
						id={key}
						method="POST"
						action="?/updateItem"
						data-save-key={key}
						use:enhance={save.submit}
						aria-label={name}
					>
						<input type="hidden" name="kind" value={kind} />
						<input type="hidden" name="id" value={item.id} />
						<AdminFields idPrefix={key} fields={text.fields} {...state} />
					</form>

					<form id={actionsForm} method="POST" use:enhance>
						<input type="hidden" name="kind" value={kind} />
						<input type="hidden" name="id" value={item.id} />
					</form>

					<div class="mt-4 flex flex-wrap items-center justify-between gap-2">
						<!-- Outside its form so the row of buttons stays together; linked by `form`. -->
						<SaveButton status={save.statusOf(key, answer)} form={key} />
						<div class="flex items-center gap-1">
							{#each ACTIONS as a (a.label)}
								<button
									type="submit"
									form={actionsForm}
									formaction={a.action}
									name={a.direction && 'direction'}
									value={a.direction}
									disabled={disabled(a.direction, i)}
									onclick={a.direction ? undefined : confirmDelete}
									aria-label="{a.label}: {name}"
									class={[
										'inline-flex size-11 items-center justify-center rounded-full text-muted-foreground focus-ring transition-colors duration-200 ease-out disabled:pointer-events-none disabled:opacity-30 motion-reduce:transition-none',
										a.direction
											? 'hover:bg-foreground/5 hover:text-foreground'
											: 'hover:bg-destructive/10 hover:text-destructive'
									]}
								>
									<a.icon class="size-5" aria-hidden="true" />
								</button>
							{/each}
						</div>
					</div>
				</li>
			{/each}
		</ol>
	{:else}
		<p class="text-muted-foreground">{T.empty}</p>
	{/if}

	<form
		method="POST"
		action="?/addItem"
		data-save-key={newKey}
		data-reset-on-save
		use:enhance={save.submit}
		class="mt-6 border-t border-border pt-6"
	>
		<h3 class="mb-4 text-lg font-semibold">{text.addHeading}</h3>
		<input type="hidden" name="kind" value={kind} />
		<AdminFields idPrefix={newKey} fields={text.fields} {...added} />
		<SaveButton status={save.statusOf(newKey, answer)} label={T.add} class="mt-4" />
	</form>
</AdminPanel>
