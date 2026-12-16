<!--
	Contact tile of the photo wall (spec § 4.3, § 5): it takes the cells the photos leave empty in
	the last row, so the wall has no hole. It is a glazed stone tile, like the tiles of the service
	wall, and the whole tile is one link to the contact page (a large target on a phone, never a
	dead box). The action label at the foot is styled like a `line` button.
-->
<script lang="ts">
	import { GALLERY_TEXT, ROUTES, UI_TEXT } from '$lib/content/site';
</script>

<a
	href={ROUTES.contact}
	class="group glaze flex size-full flex-col items-start justify-between gap-6 rounded-[2px] p-4 text-foreground no-underline focus-ring md:p-7"
>
	<span class="text-lg leading-snug font-medium text-balance md:text-xl">
		{GALLERY_TEXT.similarProject}
	</span>
	<span
		class="border-b border-grout pb-1 text-[0.9375rem] font-semibold transition-colors group-hover:border-foreground"
		>{UI_TEXT.cta.primaryShort}</span
	>
</a>
