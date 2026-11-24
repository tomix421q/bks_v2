import type { Attachment } from 'svelte/attachments';
import { animate } from 'motion';

/**
 * Pulls an element a few pixels towards the pointer and springs it back on leave
 * (after Svelte Bits "Magnet"). Uses `transform`; the element's `scale` (press effect)
 * is a separate property, so both work together.
 *
 * Does nothing on touch devices or with `prefers-reduced-motion: reduce`.
 *
 * @param strength Share of the pointer offset the element follows (0.2 = 20 %).
 */
export function magnetic(strength = 0.2): Attachment<HTMLElement> {
	return (node) => {
		const allowed = matchMedia(
			'(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
		).matches;
		if (!allowed) return;

		const spring = { type: 'spring', stiffness: 260, damping: 18, mass: 0.6 } as const;

		const onMove = (e: PointerEvent) => {
			const r = node.getBoundingClientRect();
			const x = (e.clientX - (r.left + r.width / 2)) * strength;
			const y = (e.clientY - (r.top + r.height / 2)) * strength;
			animate(node, { x, y }, spring);
		};
		const onLeave = () => animate(node, { x: 0, y: 0 }, spring);

		node.addEventListener('pointermove', onMove);
		node.addEventListener('pointerleave', onLeave);
		return () => {
			node.removeEventListener('pointermove', onMove);
			node.removeEventListener('pointerleave', onLeave);
			node.style.removeProperty('transform');
		};
	};
}
