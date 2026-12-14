<!--
	Contact tile of the photo wall (spec § 4.3, § 5): it takes the cells the photos leave empty in
	the last row, so the wall has no hole. It has the shape of a tile, in the colour of the stone
	under the photos.
-->
<script lang="ts">
	import { GALLERY_TEXT, ROUTES, UI_TEXT } from '$lib/content/site';
	import Button from '$lib/components/atoms/Button.svelte';
</script>

<div
	class="flex size-full flex-col items-start justify-between gap-6 overflow-hidden rounded-[2px] bg-surface p-4 md:p-7"
>
	<p class="text-lg leading-snug font-medium text-balance md:text-xl">
		{GALLERY_TEXT.similarProject}
	</p>
	<Button variant="line" href={ROUTES.contact}>{UI_TEXT.cta.primaryShort}</Button>
</div>
