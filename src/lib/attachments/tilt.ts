import type { Attachment } from 'svelte/attachments';

type TiltOptions = {
	/** Maximum rotation in degrees (spec § 4.6 point 5: 2–4°). */
	max?: number;
	/** CSS selector: tilt matching descendants instead of the element itself. */
	selector?: string;
};

const PERSPECTIVE = 'perspective(800px)';
const RETURN = 'transform 450ms var(--ease-out-expo)';
const FOLLOW = 'transform 120ms ease-out';

/**
 * Tilts an element a few degrees in perspective towards the pointer and eases it back
 * on leave (spec § 4.6 point 5, ticket 19). Uses `transform`, so it never fights the
 * `translate` of entrance or parallax animations.
 *
 * Does nothing on touch devices or with `prefers-reduced-motion: reduce`.
 */
export function tilt({ max = 3, selector }: TiltOptions = {}): Attachment<HTMLElement> {
	return (node) => {
		const allowed = matchMedia(
			'(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
		).matches;
		if (!allowed) return;

		const targets = selector ? [...node.querySelectorAll<HTMLElement>(selector)] : [node];
		const cleanups = targets.map((el) => bind(el, max));
		return () => cleanups.forEach((fn) => fn());
	};
}

function bind(el: HTMLElement, max: number) {
	let frame = 0;
	let last: PointerEvent | null = null;

	const apply = () => {
		frame = 0;
		if (!last) return;
		const r = el.getBoundingClientRect();
		// -0.5 … 0.5 from the center of the element.
		const x = (last.clientX - r.left) / r.width - 0.5;
		const y = (last.clientY - r.top) / r.height - 0.5;
		el.style.transform = `${PERSPECTIVE} rotateX(${(-y * 2 * max).toFixed(2)}deg) rotateY(${(x * 2 * max).toFixed(2)}deg)`;
	};

	const onMove = (e: PointerEvent) => {
		last = e;
		el.style.transition = FOLLOW;
		if (!frame) frame = requestAnimationFrame(apply);
	};

	const onLeave = () => {
		last = null;
		cancelAnimationFrame(frame);
		frame = 0;
		el.style.transition = RETURN;
		el.style.transform = '';
	};

	el.addEventListener('pointermove', onMove);
	el.addEventListener('pointerleave', onLeave);

	return () => {
		el.removeEventListener('pointermove', onMove);
		el.removeEventListener('pointerleave', onLeave);
		cancelAnimationFrame(frame);
		el.style.transform = '';
		el.style.transition = '';
	};
}
