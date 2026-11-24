/**
 * Pre-renders the SVG noise textures (Grain, MarbleBackdrop veins) into static images.
 * Firefox rasterises `feTurbulence` filters on the CPU and may redo it every frame, which made
 * the page very heavy there. Static bitmaps cost nothing to draw.
 * Run: `bun scripts/render-textures.ts`
 */
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const OUT = 'static/texture';

const GRAIN = `<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`;

const VEINS = `<svg xmlns='http://www.w3.org/2000/svg' width='1600' height='1000' viewBox='0 0 1600 1000'><filter id='v' x='0' y='0'><feTurbulence type='fractalNoise' baseFrequency='0.0022 0.0075' numOctaves='5' seed='11'/><feColorMatrix type='matrix' values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 0 0 0 0'/><feComponentTransfer><feFuncA type='table' tableValues='0 0 0 0 0 0.9 0 0 0 0 0'/></feComponentTransfer></filter><rect width='100%' height='100%' filter='url(#v)'/></svg>`;

mkdirSync(OUT, { recursive: true });
await sharp(Buffer.from(GRAIN)).webp({ quality: 85 }).toFile(`${OUT}/grain.webp`);
await sharp(Buffer.from(VEINS)).webp({ quality: 80, alphaQuality: 80 }).toFile(`${OUT}/veins.webp`);
