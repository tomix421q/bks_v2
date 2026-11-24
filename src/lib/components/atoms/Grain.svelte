<!--
	Grain (spec § 4.6 point 6): static SVG noise behind all content, so the bare page background
	reads as stone instead of a flat colour. It sits under every section, card and photo, so only
	the bare background shows it. The noise is desaturated inside the SVG, so it adds no colour.
	A pre-rendered bitmap (scripts/render-textures.ts), not a live SVG filter: Firefox rasterises
	feTurbulence on the CPU, which made the page very heavy there.
-->
<div
	aria-hidden="true"
	class="pointer-events-none fixed inset-0 -z-10 bg-[url(/texture/grain.webp)] opacity-[0.05] mix-blend-multiply"
></div>
