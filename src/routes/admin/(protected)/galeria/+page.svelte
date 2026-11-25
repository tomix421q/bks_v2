<script lang="ts">
	import { enhance } from '$app/forms';
	import { ADMIN_GALLERY_PAGE as P, ADMIN_SECTIONS } from '$lib/content/admin';
	import AdminPanel from '$lib/components/atoms/AdminPanel.svelte';
	import Button from '$lib/components/atoms/Button.svelte';
	import AdminSection from '$lib/components/organism/AdminSection.svelte';
	import GalleryUploader from '$lib/components/organism/GalleryUploader.svelte';

	let { data, form } = $props();

	const gallery = $derived(data.gallery);
</script>

<AdminSection title={ADMIN_SECTIONS.gallery.title}>
	<div class="grid gap-6">
		<GalleryUploader answer={form} />

		<AdminPanel heading={P.listHeading}>
			{#if gallery.photos.length}
				<ul class="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4">
					{#each gallery.photos as photo, i (photo.id)}
						<li class="flex flex-col gap-2">
							<img
								src={photo.thumb}
								width={photo.width}
								height={photo.height}
								alt={photo.caption ?? P.photoAlt(i + 1)}
								loading="lazy"
								decoding="async"
								class="aspect-square w-full rounded-xl border border-border bg-card object-cover"
							/>
							<!-- Two steps without JS too: the form only appears after opening the details. -->
							<details>
								<summary
									class="inline-flex min-h-11 cursor-pointer list-none items-center rounded-full px-3 text-sm text-muted-foreground focus-ring hover:bg-destructive/10 hover:text-destructive [&::-webkit-details-marker]:hidden"
								>
									{P.delete}<span class="sr-only"> {P.photoAlt(i + 1)}</span>
								</summary>
								<form method="POST" action="?/delete" use:enhance class="grid gap-2">
									<p class="text-sm">{P.deleteConfirm}</p>
									<input type="hidden" name="id" value={photo.id} />
									<Button type="submit" size="sm" class="w-full">{P.deleteConfirmYes}</Button>
								</form>
							</details>
						</li>
					{/each}
				</ul>
				{#if gallery.hasMore}
					<p class="mt-6">
						<Button variant="glass" size="sm" href="?strana={gallery.page + 1}">{P.more}</Button>
					</p>
				{/if}
			{:else}
				<p class="text-muted-foreground">{P.empty}</p>
			{/if}
		</AdminPanel>
	</div>
</AdminSection>
