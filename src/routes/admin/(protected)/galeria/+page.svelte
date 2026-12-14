<script lang="ts">
	import type { SubmitFunction } from '@sveltejs/kit';
	import { enhance } from '$app/forms';
	import { CheckSquare, Images, Trash2, X } from '@lucide/svelte';
	import { ADMIN_GALLERY_PAGE as P, ADMIN_SECTIONS } from '$lib/content/admin';
	import AdminPanel from '$lib/components/atoms/AdminPanel.svelte';
	import Button from '$lib/components/atoms/Button.svelte';
	import Popover from '$lib/components/atoms/Popover.svelte';
	import AdminSection from '$lib/components/organism/AdminSection.svelte';
	import AdminPhotoCard from '$lib/components/organism/AdminPhotoCard.svelte';
	import GalleryUploader from '$lib/components/organism/GalleryUploader.svelte';

	let { data, form } = $props();

	const gallery = $derived(data.gallery);

	const BULK_FORM = 'gallery-bulk-delete';
	const BULK_CONFIRM = 'gallery-bulk-delete-confirm';

	// Selection mode is the #gallery-select checkbox, so it also works without JS (CSS :has).
	let selecting = $state(false);
	let selected = $state<number[]>([]);
	let confirm = $state<HTMLElement>();

	// After a bulk delete the selection is cleared and the mode closed.
	const submitBulk: SubmitFunction = () => {
		return async ({ result, update }) => {
			await update();
			if (result.type === 'success') {
				confirm?.hidePopover();
				selected = [];
				selecting = false;
			}
		};
	};
</script>

<AdminSection title={ADMIN_SECTIONS.gallery.title} icon={ADMIN_SECTIONS.gallery.icon}>
	<div class="grid grid-cols-1 gap-4">
		<GalleryUploader answer={form} />

		<div class="group/select">
			<AdminPanel heading={P.listHeading} lead={P.pinnedHint} icon={Images}>
				{#snippet actions()}
					{#if gallery.photos.length}
						<label
							class="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-xs border border-grout bg-background px-4 text-sm font-medium hover:bg-surface has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary"
						>
							<input
								id="gallery-select"
								type="checkbox"
								class="peer sr-only"
								bind:checked={selecting}
								onchange={() => !selecting && (selected = [])}
							/>
							<CheckSquare class="size-4 peer-checked:hidden" aria-hidden="true" />
							<X class="hidden size-4 peer-checked:block" aria-hidden="true" />
							<span class="peer-checked:hidden">{P.select}</span>
							<span class="hidden peer-checked:inline">{P.selectCancel}</span>
						</label>
					{/if}
				{/snippet}

				{#if gallery.photos.length}
					<p
						class="mb-3 hidden text-sm text-muted-foreground group-has-[#gallery-select:checked]/select:block"
					>
						{P.selectHint}
					</p>
					<ul class="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4 xl:grid-cols-5">
						{#each gallery.photos as photo, i (photo.id)}
							<AdminPhotoCard
								{photo}
								position={i + 1}
								answer={form}
								bulkForm={BULK_FORM}
								bind:selected
							/>
						{/each}
					</ul>
					{#if gallery.hasMore}
						<p class="mt-4">
							<Button variant="line" href="?strana={gallery.page + 1}">{P.more}</Button>
						</p>
					{/if}

					<!-- Bulk delete bar, only in selection mode. The checkboxes on the photos belong to
					     this form through their `form` attribute. -->
					<form id={BULK_FORM} method="POST" action="?/delete" use:enhance={submitBulk}></form>
					<div
						class="sticky bottom-3 z-20 mt-4 hidden items-center justify-between gap-3 rounded-xs border border-grout bg-background py-1.5 pr-1.5 pl-4 group-has-[#gallery-select:checked]/select:flex"
					>
						<span class="text-sm font-medium tabular-nums" aria-live="polite">
							{P.selectedCount(selected.length)}
						</span>
						<Button
							variant="danger"
							size="xs"
							popovertarget={BULK_CONFIRM}
							disabled={selecting && selected.length === 0}
						>
							<Trash2 class="size-4" aria-hidden="true" />
							{P.deleteSelected}
						</Button>
					</div>
					<Popover id={BULK_CONFIRM} bind:element={confirm}>
						<p>{P.deleteSelectedConfirm(selected.length || null)}</p>
						{#snippet actions()}
							<Button type="submit" variant="danger" size="xs" form={BULK_FORM}
								>{P.deleteConfirmYes}</Button
							>
						{/snippet}
					</Popover>
				{:else}
					<p class="text-muted-foreground">{P.empty}</p>
				{/if}
			</AdminPanel>
		</div>
	</div>
</AdminSection>
