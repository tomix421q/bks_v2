<!--
	Marble ground (concept Mramor), fixed behind all content:
	1. pearl base (`bg-background`),
	2. soft light spots in the logo blue, sky, champagne and rose that drift very slowly, so the
	   glass surfaces above have colour to refract,
	3. faint marble veins: static SVG noise cut into thin bands, used as a mask over the text
	   colour, so the veins use the theme token instead of a fixed colour.
	Spots only move with motion allowed; everything is static otherwise. Transform-only
	animations on fixed layers, so scrolling stays on the compositor.
-->
<script lang="ts">
	const VEINS = `url("data:image/svg+xml,${encodeURIComponent(
		`<svg xmlns='http://www.w3.org/2000/svg' width='1600' height='1000' viewBox='0 0 1600 1000'><filter id='v' x='0' y='0'><feTurbulence type='fractalNoise' baseFrequency='0.0022 0.0075' numOctaves='5' seed='11'/><feColorMatrix type='matrix' values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 0 0 0 0'/><feComponentTransfer><feFuncA type='table' tableValues='0 0 0 0 0 0.9 0 0 0 0 0'/></feComponentTransfer></filter><rect width='100%' height='100%' filter='url(#v)'/></svg>`
	)}")`;

	const SPOTS = [
		'-top-[20vmax] -left-[15vmax] size-[70vmax] [--spot:var(--glow-warm)] motion-safe:animate-drift-a',
		'top-[5vh] -right-[20vmax] size-[65vmax] [--spot:var(--glow-brand)] motion-safe:animate-drift-b',
		'top-[45vh] left-[10vw] size-[55vmax] [--spot:var(--glow-sky)] motion-safe:animate-drift-b',
		'-bottom-[25vmax] right-[5vw] size-[60vmax] [--spot:var(--glow-rose)] motion-safe:animate-drift-a'
	];
</script>

<div
	aria-hidden="true"
	class="pointer-events-none fixed inset-0 -z-20 overflow-hidden bg-background"
>
	{#each SPOTS as spot (spot)}
		<div
			class="absolute rounded-full bg-[radial-gradient(closest-side,var(--spot),transparent)] will-change-transform {spot}"
		></div>
	{/each}
	<div
		class="absolute inset-0 bg-foreground [mask-size:cover] [mask-position:center] opacity-[0.05]"
		style:mask-image={VEINS}
		style:-webkit-mask-image={VEINS}
	></div>
</div>
