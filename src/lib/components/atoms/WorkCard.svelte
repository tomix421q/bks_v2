<!--
	Contact tile of the photo wall (spec § 4.3, § 5): it takes the cells the photos leave empty in
	the last row, so the wall has no hole. It is a glazed stone tile, like the tiles of the service
	wall.
-->
<script lang="ts">
	import { GALLERY_TEXT, ROUTES, UI_TEXT } from '$lib/content/site';
	import Button from '$lib/components/atoms/Button.svelte';
</script>

<div
	class="glaze flex size-full flex-col items-start justify-between gap-6 rounded-[2px] p-4 md:p-7"
>
	<p class="text-lg leading-snug font-medium text-balance md:text-xl">
		{GALLERY_TEXT.similarProject}
	</p>
	<!-- On a phone the dock and the footer already offer this action, so only the wide wall shows it. -->
	<Button variant="line" href={ROUTES.contact} class="max-md:hidden"
		>{UI_TEXT.cta.primaryShort}</Button
	>
</div>
