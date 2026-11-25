<!--
	One photo of the admin gallery, compact: the thumbnail carries the „Pripnutá“ / „Na úvode“
	badges, the caption (if any) and three small icon buttons: edit caption, pin, delete.
	Caption and delete open a native popover (works without JS too); pin submits straight away.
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
	import SaveButton from '$lib/components/atoms/SaveButton.svelte';

	let {
		photo,
		position,
		answer
	}: {
		photo: GalleryPhoto;
		/** 1-based place in the gallery order, for the accessible names. */
		position: number;
		answer: AdminFormAnswer | null | undefined;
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

	const popoverClass =
		'm-auto w-[min(24rem,calc(100vw-2rem))] rounded-2xl border border-border bg-card p-4 text-foreground shadow-xl backdrop:bg-foreground/30';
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

	<div class="absolute top-2 right-2 flex flex-col gap-1.5">
		<IconButton label="{P.editCaption} – {name}" popovertarget={captionId}>
			<Pencil aria-hidden="true" />
		</IconButton>

		<form method="POST" action="?/pin" use:enhance>
			<input type="hidden" name="id" value={photo.id} />
			<input type="hidden" name="pinned" value={photo.pinned ? 'false' : 'true'} />
			<IconButton
				type="submit"
				label="{photo.pinned ? P.unpin : P.pin} – {name}"
				active={photo.pinned}
				aria-pressed={photo.pinned}
			>
				{#if photo.pinned}<PinOff aria-hidden="true" />{:else}<Pin aria-hidden="true" />{/if}
			</IconButton>
		</form>

		<IconButton label="{P.delete} – {name}" tone="danger" popovertarget={deleteId}>
			<Trash2 aria-hidden="true" />
		</IconButton>
	</div>

	{#if photo.caption || fields.errors.caption}
		<p
			class="absolute inset-x-0 bottom-0 truncate bg-background/85 px-3 py-1.5 text-sm backdrop-blur-sm"
		>
			{#if fields.errors.caption}
				<span class="text-destructive">{fields.errors.caption}</span>
			{:else}
				{photo.caption}
			{/if}
		</p>
	{/if}

	<div id={captionId} popover="auto" bind:this={captionPopover} class={popoverClass}>
		<form
			method="POST"
			action="?/caption"
			data-save-key={key}
			use:enhance={submitCaption}
			aria-label={name}
			class="grid gap-3"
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
			<div class="flex justify-end gap-2">
				<Button variant="link" popovertarget={captionId} popovertargetaction="hide">
					{P.cancel}
				</Button>
				<SaveButton status={save.statusOf(key, answer)} />
			</div>
		</form>
	</div>

	<div id={deleteId} popover="auto" class={popoverClass}>
		<form method="POST" action="?/delete" use:enhance class="grid gap-4">
			<p>{P.deleteConfirm}</p>
			<input type="hidden" name="id" value={photo.id} />
			<div class="flex justify-end gap-2">
				<Button variant="link" popovertarget={deleteId} popovertargetaction="hide">
					{P.cancel}
				</Button>
				<Button type="submit" size="sm">{P.deleteConfirmYes}</Button>
			</div>
		</form>
	</div>
</li>
