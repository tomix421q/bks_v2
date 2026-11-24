import type { Attachment } from 'svelte/attachments';

/**
 * Feeds the pointer position into `--spot-x` / `--spot-y` (px, relative to the element),
 * so CSS can paint a soft light that follows the cursor (after Svelte Bits "Spotlight Card"
 * and Magic UI "Magic Card"). Only on devices with a fine pointer; the light itself is pure
 * CSS in GlassCard and stays off with `prefers-reduced-motion`.
 */
export function spotlight(): Attachment<HTMLElement> {
	return (node) => {
		if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;

		let frame = 0;
		let last: PointerEvent | null = null;
		const apply = () => {
			frame = 0;
			if (!last) return;
			const r = node.getBoundingClientRect();
			node.style.setProperty('--spot-x', `${last.clientX - r.left}px`);
			node.style.setProperty('--spot-y', `${last.clientY - r.top}px`);
		};
		const onMove = (e: PointerEvent) => {
			last = e;
			if (!frame) frame = requestAnimationFrame(apply);
		};

		node.addEventListener('pointermove', onMove);
		return () => {
			node.removeEventListener('pointermove', onMove);
			cancelAnimationFrame(frame);
		};
	};
}
