/**
 * Pre-renders the SVG noise texture (Grain) into a static image.
 * Firefox rasterises `feTurbulence` filters on the CPU and may redo it every frame, which made
 * the page very heavy there. Static bitmaps cost nothing to draw.
 * Run: `bun scripts/render-textures.ts`
 */
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const OUT = 'static/texture';

const GRAIN = `<svg xmlns='http://www.w3.org/2000/svg' width='128' height='128'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`;

mkdirSync(OUT, { recursive: true });
// A small grey tile (18 kB instead of 70 kB): the grain sits at 5 % opacity, so detail is invisible
// and the file only competes with the main photo for bandwidth on a phone.
await sharp(Buffer.from(GRAIN)).greyscale().webp({ quality: 50 }).toFile(`${OUT}/grain.webp`);
