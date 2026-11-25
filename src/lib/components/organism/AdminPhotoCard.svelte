<!--
	One photo of the admin gallery: thumbnail with the „Pripnutá“ / „Na úvode“ badges, a caption
	form (Save with „Ukladám… / Uložené“), the pin toggle and Delete. Everything is a plain form
	action, so it works without JS too.
-->
<script lang="ts">
	import { enhance } from '$app/forms';
	import { Pin } from '@lucide/svelte';
	import { ADMIN_GALLERY_PAGE as P } from '$lib/content/admin';
	import type { GalleryPhoto } from '$lib/server/gallery';
	import { FORM_KEYS, formState, type AdminFormAnswer } from '$lib/utils/adminForm';
	import { saveStatus } from '$lib/utils/saveStatus.svelte';
	import Button from '$lib/components/atoms/Button.svelte';
	import FormField from '$lib/components/atoms/FormField.svelte';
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
	const state = $derived(formState(answer, key, { caption: photo.caption ?? '' }));
	const name = $derived(P.photoAlt(position));
	const badges = $derived(
		[photo.pinned && P.badgePinned, photo.onHome && P.badgeOnHome].filter(Boolean) as string[]
	);
</script>

<li class="flex flex-col gap-3 rounded-md border border-border bg-background/60 p-3">
	<div class="relative">
		<img
			src={photo.thumb}
			width={photo.width}
			height={photo.height}
			alt={photo.caption ?? name}
			loading="lazy"
			decoding="async"
			class="aspect-square w-full rounded-xl border border-border bg-card object-cover"
		/>
		{#if badges.length}
			<ul class="absolute top-2 left-2 flex flex-wrap gap-1">
				{#each badges as badge (badge)}
					<li
						class="rounded-full bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground"
					>
						{badge}
					</li>
				{/each}
			</ul>
		{/if}
	</div>

	<form
		method="POST"
		action="?/caption"
		data-save-key={key}
		use:enhance={save.submit}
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
			value={state.values.caption}
			error={state.errors.caption}
		/>
		<SaveButton status={save.statusOf(key, answer)} class="w-full sm:w-auto" />
	</form>

	<div class="flex flex-wrap items-center gap-2">
		<form method="POST" action="?/pin" use:enhance>
			<input type="hidden" name="id" value={photo.id} />
			<input type="hidden" name="pinned" value={photo.pinned ? 'false' : 'true'} />
			<Button type="submit" size="sm" variant="glass">
				<Pin class="size-4" aria-hidden="true" />
				{photo.pinned ? P.unpin : P.pin}<span class="sr-only"> {name}</span>
			</Button>
		</form>

		<!-- Two steps without JS too: the form only appears after opening the details. -->
		<details class="grow">
			<summary
				class="inline-flex min-h-11 cursor-pointer list-none items-center rounded-full px-3 text-sm text-muted-foreground focus-ring hover:bg-destructive/10 hover:text-destructive [&::-webkit-details-marker]:hidden"
			>
				{P.delete}<span class="sr-only"> {name}</span>
			</summary>
			<form method="POST" action="?/delete" use:enhance class="grid gap-2">
				<p class="text-sm">{P.deleteConfirm}</p>
				<input type="hidden" name="id" value={photo.id} />
				<Button type="submit" size="sm" class="w-full">{P.deleteConfirmYes}</Button>
			</form>
		</details>
	</div>
</li>
