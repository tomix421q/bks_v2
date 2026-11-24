<!--
	Marble ground (concept Mramor), fixed behind all content:
	1. pearl base (`bg-background`),
	2. soft light spots in the logo blue, sky, champagne and rose, so the
	   glass surfaces above have colour to refract,
	3. faint marble veins: noise cut into thin bands, used as a mask over the text colour, so
	   the veins use the theme token instead of a fixed colour. The mask is a pre-rendered bitmap
	   (scripts/render-textures.ts), not a live SVG filter, which Firefox rasterises on the CPU.
	Static on purpose: moving spots change what is behind every glass surface, so the browser
	re-blurs each backdrop-filter on every frame (very heavy on the GPU in Firefox).
-->
<script lang="ts">
	const SPOTS = [
		'-top-[20vmax] -left-[15vmax] size-[70vmax] [--spot:var(--glow-warm)]',
		'top-[5vh] -right-[20vmax] size-[65vmax] [--spot:var(--glow-brand)]',
		'top-[45vh] left-[10vw] size-[55vmax] [--spot:var(--glow-sky)]',
		'-bottom-[25vmax] right-[5vw] size-[60vmax] [--spot:var(--glow-rose)]'
	];
</script>

<div
	aria-hidden="true"
	class="pointer-events-none fixed inset-0 -z-20 overflow-hidden bg-background"
>
	{#each SPOTS as spot (spot)}
		<div
			class="absolute rounded-full bg-[radial-gradient(closest-side,var(--spot),transparent)] {spot}"
		></div>
	{/each}
	<div
		class="absolute inset-0 bg-foreground [mask-image:url(/texture/veins.webp)] [mask-size:cover] [mask-position:center] opacity-[0.05]"
	></div>
</div>
