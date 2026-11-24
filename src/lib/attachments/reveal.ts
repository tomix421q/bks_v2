import type { Attachment } from 'svelte/attachments';
import { animate, inView } from 'motion';

export type RevealOptions = {
	/** Start offset in px (moves up into place). */
	y?: number;
	/** Start blur in px (sharpens into place), after Spell UI "Blur Reveal". */
	blur?: number;
};

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

/**
 * Fades, lifts and sharpens an element when it scrolls into view (driven by `motion`).
 *
 * The element stays visible in SSR and without JS: it is hidden only on the client,
 * only when it starts below the fold (so nothing visible blinks), and never with
 * `prefers-reduced-motion: reduce`. Inline styles are removed once the animation ends,
 * so the element's own transforms (tilt, FLIP) are never overridden.
 *
 * @param delay Stagger in ms, e.g. `reveal(i * 60)` for list items.
 */
export function reveal(
	delay = 0,
	{ y = 20, blur = 8 }: RevealOptions = {}
): Attachment<HTMLElement> {
	return (node) => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		if (node.getBoundingClientRect().top < innerHeight) return;

		const clear = () => {
			node.style.removeProperty('opacity');
			node.style.removeProperty('transform');
			node.style.removeProperty('filter');
		};

		node.style.opacity = '0';
		node.style.transform = `translateY(${y}px)`;
		node.style.filter = `blur(${blur}px)`;

		const stop = inView(
			node,
			() => {
				animate(
					node,
					{ opacity: 1, transform: 'translateY(0px)', filter: 'blur(0px)' },
					{ duration: 0.9, delay: delay / 1000, ease: EASE_OUT_EXPO }
				).then(clear);
			},
			{ margin: '0px 0px -10% 0px' }
		);

		return () => {
			stop();
			clear();
		};
	};
}
