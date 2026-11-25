<!--
	One photo of the admin gallery, compact: the thumbnail carries the „Pripnutá“ / „Na úvode“
	badges, the caption (if any), edit caption + pin in the bottom corner and a faintly red delete
	at the top. Caption and delete open a native popover (works without JS too); pin submits
	straight away. In the gallery's selection mode the photo turns into a bulk-delete checkbox.
	Every change is a plain form action.
-->
<script lang="ts">
	import type { SubmitFunction } from '@sveltejs/kit';
	import { enhance } from '$app/forms';
	import { Pencil, Pin, PinOff, Trash2 } from '@lucide/svelte';
	import { ADMIN_GALLERY_PAGE as P } from '$lib/content/admin';
	import type { GalleryPhoto } from '$lib/server/gallery';
	import { FORM_KEYS, formState, type AdminFormAnswer } from '$lib/utils/adminForm';
	import { saveStatus } from '$lib/utils/saveStatus.svelte';
	import Button from '$lib/components/atoms/Button.svelte';
	import FormField from '$lib/components/atoms/FormField.svelte';
	import IconButton from '$lib/components/atoms/IconButton.svelte';
	import Popover from '$lib/components/atoms/Popover.svelte';
	import SaveButton from '$lib/components/atoms/SaveButton.svelte';

	let {
		photo,
		position,
		answer,
		bulkForm,
		selected = $bindable([])
	}: {
		photo: GalleryPhoto;
		/** 1-based place in the gallery order, for the accessible names. */
		position: number;
		answer: AdminFormAnswer | null | undefined;
		/** Id of the gallery's bulk-delete form the selection checkbox belongs to. */
		bulkForm: string;
		/** Ids of the photos selected for bulk delete (shared by all cards). */
		selected?: number[];
	} = $props();

	const save = saveStatus();

	const key = $derived(FORM_KEYS.photo(photo.id));
	const fields = $derived(formState(answer, key, { caption: photo.caption ?? '' }));
	const name = $derived(P.photoAlt(position));
	const badges = $derived(
		[photo.pinned && P.badgePinned, photo.onHome && P.badgeOnHome].filter(Boolean) as string[]
	);
	const captionId = $derived(`${key}-caption-popover`);
	const deleteId = $derived(`${key}-delete-popover`);

	let captionPopover = $state<HTMLElement>();

	// The caption popover closes after a successful save; the new caption then shows on the card.
	const submitCaption: SubmitFunction = async (input) => {
		const after = await save.submit(input);
		return async (opts) => {
			if (after) await after(opts);
			else await opts.update({ reset: false });
			if (opts.result.type === 'success') captionPopover?.hidePopover();
		};
	};
</script>

<li class="relative overflow-hidden rounded-xl border border-border bg-card">
	<img
		src={photo.thumb}
		width={photo.width}
		height={photo.height}
		alt={photo.caption ?? name}
		loading="lazy"
		decoding="async"
		class="aspect-square w-full object-cover"
	/>

	{#if badges.length}
		<ul class="absolute top-2 left-2 flex flex-col items-start gap-1">
			{#each badges as badge (badge)}
				<li
					class="rounded-full bg-primary px-2 py-0.5 text-xs font-medium text-primary-foreground shadow-sm"
				>
					{badge}
				</li>
			{/each}
		</ul>
	{/if}

	<!-- Selection mode (toggled by the gallery's #gallery-select checkbox, CSS only, so no JS
	     needed): the whole photo becomes a checkbox of the bulk-delete form, actions hide. -->
	<label
		class="absolute inset-0 hidden cursor-pointer rounded-xl ring-primary ring-inset group-has-[#gallery-select:checked]/select:block has-[:checked]:bg-primary/25 has-[:checked]:ring-4"
	>
		<input
			type="checkbox"
			name="id"
			value={photo.id}
			form={bulkForm}
			checked={selected.includes(photo.id)}
			onchange={(e) =>
				(selected = e.currentTarget.checked
					? [...selected, photo.id]
					: selected.filter((id) => id !== photo.id))}
			aria-label={P.selectPhoto(name)}
			class="absolute top-2 right-2 size-6 accent-primary"
		/>
	</label>

	<div
		class="absolute right-2 bottom-2 z-10 flex flex-col gap-1 group-has-[#gallery-select:checked]/select:hidden"
	>
		<IconButton overlay label="{P.editCaption} – {name}" popovertarget={captionId}>
			<Pencil aria-hidden="true" />
		</IconButton>

		<form method="POST" action="?/pin" use:enhance>
			<input type="hidden" name="id" value={photo.id} />
			<input type="hidden" name="pinned" value={photo.pinned ? 'false' : 'true'} />
			<IconButton
				overlay
				type="submit"
				label="{photo.pinned ? P.unpin : P.pin} – {name}"
				active={photo.pinned}
				aria-pressed={photo.pinned}
			>
				{#if photo.pinned}<PinOff aria-hidden="true" />{:else}<Pin aria-hidden="true" />{/if}
			</IconButton>
		</form>
	</div>

	<!-- Delete sits apart from the other actions (top corner), so it is not hit by mistake. -->
	<IconButton
		overlay
		tone="danger"
		label="{P.delete} – {name}"
		popovertarget={deleteId}
		class="absolute top-2 right-2 group-has-[#gallery-select:checked]/select:hidden"
	>
		<Trash2 aria-hidden="true" />
	</IconButton>

	{#if photo.caption || fields.errors.caption}
		<p
			class="absolute inset-x-0 bottom-0 truncate bg-background/85 py-1.5 pr-12 pl-3 text-sm backdrop-blur-sm"
		>
			{#if fields.errors.caption}
				<span class="text-destructive">{fields.errors.caption}</span>
			{:else}
				{photo.caption}
			{/if}
		</p>
	{/if}

	<Popover id={captionId} bind:element={captionPopover}>
		<form
			id="{key}-caption-form"
			method="POST"
			action="?/caption"
			data-save-key={key}
			use:enhance={submitCaption}
			aria-label={name}
		>
			<input type="hidden" name="id" value={photo.id} />
			<FormField
				id="{key}-caption"
				name="caption"
				label={P.caption.label}
				hint={P.caption.hint}
				multiline
				rows={2}
				value={fields.values.caption}
				error={fields.errors.caption}
			/>
		</form>
		{#snippet actions()}
			<SaveButton size="xs" form="{key}-caption-form" status={save.statusOf(key, answer)} />
		{/snippet}
	</Popover>

	<Popover id={deleteId}>
		<form id="{key}-delete-form" method="POST" action="?/delete" use:enhance>
			<p>{P.deleteConfirm}</p>
			<input type="hidden" name="id" value={photo.id} />
		</form>
		{#snippet actions()}
			<Button type="submit" variant="danger" size="xs" form="{key}-delete-form"
				>{P.deleteConfirmYes}</Button
			>
		{/snippet}
	</Popover>
</li>
