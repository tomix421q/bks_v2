<!--
	Grain (spec § 4.6 point 6): static SVG noise behind all content, so the bare page background
	reads as stone instead of a flat colour. It sits under every section, card and photo, so only
	the bare background shows it. The noise is desaturated inside the SVG, so it adds no colour.
	Static and fixed, so the browser rasterises it once and scrolling stays smooth.
-->
<script lang="ts">
	const NOISE = `url("data:image/svg+xml,${encodeURIComponent(
		`<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`
	)}")`;
</script>

<div
	aria-hidden="true"
	class="pointer-events-none fixed inset-0 -z-10 opacity-[0.05] mix-blend-multiply"
	style:background-image={NOISE}
></div>
