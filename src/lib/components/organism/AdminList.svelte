<!--
	One ordered list of the „Texty a služby“ page (facts, services or extra services). Every item
	is its own form with Save; its header holds small icon buttons to move it up/down and delete it
	(delete asks in a native popover). A collapsible form adds a new item at the end. Move and
	Delete post a separate small form (linked by the `form` attribute), so they never reset text the
	owner typed into the item but has not saved yet.
	Plain form actions and native popover/details, so it all works without JS; with JS saving
	shows „Ukladám… / Uložené“.
-->
<script lang="ts">
	import type { Component } from 'svelte';
	import { enhance } from '$app/forms';
	import { ArrowDown, ArrowUp, Hammer, Hash, ListPlus, Plus, Trash2 } from '@lucide/svelte';
	import { ADMIN_LIST_TEXT as T, type AdminListKind, type AdminListText } from '$lib/content/admin';
	import { FORM_KEYS, formState, type AdminFormAnswer } from '$lib/utils/adminForm';
	import { saveStatus } from '$lib/utils/saveStatus.svelte';
	import AdminPanel from '$lib/components/atoms/AdminPanel.svelte';
	import Button from '$lib/components/atoms/Button.svelte';
	import IconButton from '$lib/components/atoms/IconButton.svelte';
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

	const ICONS: Record<AdminListKind, Component<{ class?: string; 'aria-hidden'?: 'true' }>> = {
		facts: Hash,
		services: Hammer,
		extras: ListPlus
	};

	const save = saveStatus();

	// Hints are examples for a new item; repeating them in every existing item only adds height.
	const itemFields = $derived(text.fields.map((field) => ({ ...field, hint: undefined })));

	const emptyValues = $derived(Object.fromEntries(text.fields.map((f) => [f.name, ''])));
	const storedValues = (item: Item) =>
		Object.fromEntries(text.fields.map((f) => [f.name, String(item[f.name] ?? '')]));

	const newKey = $derived(FORM_KEYS.add(kind));
	const added = $derived(formState(answer, newKey, emptyValues));
	// The add form opens by itself when its last submit failed, so the error is visible.
	const addFailed = $derived(Object.values(added.errors).some(Boolean));

	const popoverClass =
		'm-auto w-[min(22rem,calc(100vw-2rem))] rounded-2xl border border-border bg-card p-4 text-foreground shadow-xl backdrop:bg-foreground/30';
</script>

<AdminPanel heading={text.heading} lead={text.lead} icon={ICONS[kind]}>
	{#if items.length}
		<ol class="grid grid-cols-1 gap-3">
			{#each items as item, i (item.id)}
				{@const key = FORM_KEYS.item(kind, item.id)}
				{@const actionsForm = `${key}-actions`}
				{@const deleteId = `${key}-delete-popover`}
				{@const state = formState(answer, key, storedValues(item))}
				{@const name = `${text.itemName} ${i + 1}`}
				<li class="rounded-md border border-border bg-background/60 p-3">
					<div class="mb-2 flex items-center justify-between gap-2">
						<span
							class="min-w-0 truncate text-sm font-semibold text-muted-foreground tabular-nums sm:hidden"
							aria-hidden="true">{i + 1}.</span
						>
						<span
							class="hidden min-w-0 truncate text-sm font-semibold text-muted-foreground sm:inline"
							>{name}</span
						>
						<div class="flex items-center gap-1.5">
							<!-- Outside its form so the header stays in one row; linked by `form`. -->
							<SaveButton status={save.statusOf(key, answer)} form={key} class="mr-1 min-h-10" />
							<IconButton
								type="submit"
								form={actionsForm}
								formaction="?/moveItem"
								name="direction"
								value="up"
								disabled={i === 0}
								label="{T.moveUp}: {name}"
							>
								<ArrowUp aria-hidden="true" />
							</IconButton>
							<IconButton
								type="submit"
								form={actionsForm}
								formaction="?/moveItem"
								name="direction"
								value="down"
								disabled={i === items.length - 1}
								label="{T.moveDown}: {name}"
							>
								<ArrowDown aria-hidden="true" />
							</IconButton>
							<IconButton tone="danger" popovertarget={deleteId} label="{T.delete}: {name}">
								<Trash2 aria-hidden="true" />
							</IconButton>
						</div>
					</div>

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
						<AdminFields idPrefix={key} fields={itemFields} {...state} />
					</form>

					<form id={actionsForm} method="POST" use:enhance>
						<input type="hidden" name="kind" value={kind} />
						<input type="hidden" name="id" value={item.id} />
					</form>

					<div id={deleteId} popover="auto" class={popoverClass}>
						<p>{T.confirmDelete}</p>
						<div class="mt-4 flex justify-end gap-2">
							<Button variant="link" popovertarget={deleteId} popovertargetaction="hide">
								{T.cancel}
							</Button>
							<Button type="submit" size="sm" form={actionsForm} formaction="?/deleteItem">
								{T.confirmYes}
							</Button>
						</div>
					</div>
				</li>
			{/each}
		</ol>
	{:else}
		<p class="text-muted-foreground">{T.empty}</p>
	{/if}

	<details open={addFailed} class="group mt-3 rounded-md border border-dashed border-border">
		<summary
			class="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-md px-3 text-[0.9375rem] font-medium focus-ring hover:bg-foreground/5 [&::-webkit-details-marker]:hidden"
		>
			<Plus
				class="size-4 text-primary transition-transform group-open:rotate-45"
				aria-hidden="true"
			/>
			{text.addHeading}
		</summary>
		<form
			method="POST"
			action="?/addItem"
			data-save-key={newKey}
			data-reset-on-save
			use:enhance={save.submit}
			class="border-t border-dashed border-border p-3"
		>
			<input type="hidden" name="kind" value={kind} />
			<AdminFields idPrefix={newKey} fields={text.fields} {...added} />
			<SaveButton status={save.statusOf(newKey, answer)} label={T.add} class="mt-3" />
		</form>
	</details>
</AdminPanel>
