<script lang="ts">
	import { Images } from '@lucide/svelte';
	import { ADMIN_GALLERY_PAGE as P, ADMIN_SECTIONS } from '$lib/content/admin';
	import AdminPanel from '$lib/components/atoms/AdminPanel.svelte';
	import Button from '$lib/components/atoms/Button.svelte';
	import AdminSection from '$lib/components/organism/AdminSection.svelte';
	import AdminPhotoCard from '$lib/components/organism/AdminPhotoCard.svelte';
	import GalleryUploader from '$lib/components/organism/GalleryUploader.svelte';

	let { data, form } = $props();

	const gallery = $derived(data.gallery);
</script>

<AdminSection title={ADMIN_SECTIONS.gallery.title} icon={ADMIN_SECTIONS.gallery.icon}>
	<div class="grid grid-cols-1 gap-4">
		<GalleryUploader answer={form} />

		<AdminPanel heading={P.listHeading} lead={P.pinnedHint} icon={Images}>
			{#if gallery.photos.length}
				<ul class="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4 xl:grid-cols-5">
					{#each gallery.photos as photo, i (photo.id)}
						<AdminPhotoCard {photo} position={i + 1} answer={form} />
					{/each}
				</ul>
				{#if gallery.hasMore}
					<p class="mt-4">
						<Button variant="glass" size="sm" href="?strana={gallery.page + 1}">{P.more}</Button>
					</p>
				{/if}
			{:else}
				<p class="text-muted-foreground">{P.empty}</p>
			{/if}
		</AdminPanel>
	</div>
</AdminSection>
