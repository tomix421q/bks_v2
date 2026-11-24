<!--
	Prototype grain (spec § 4.6 point 6, ticket 19): static SVG noise over the whole page.
	The noise is desaturated inside the SVG (feColorMatrix), so it adds no colour of its own;
	soft-light blending makes it read as material on the graphite instead of a grey veil.
	Static and fixed, so the browser rasterises it once and scrolling stays smooth.
-->
<script lang="ts">
	const NOISE = `url("data:image/svg+xml,${encodeURIComponent(
		`<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`
	)}")`;
</script>

<div
	aria-hidden="true"
	class="pointer-events-none fixed inset-0 z-40 opacity-[0.04] mix-blend-soft-light"
	style:background-image={NOISE}
></div>
