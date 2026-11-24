import type { Attachment } from 'svelte/attachments';

/**
 * Fades an element in and lifts it slightly when it scrolls into view.
 *
 * The element stays visible in SSR and without JS: it is hidden only on the client,
 * only when it starts below the fold (so nothing visible blinks), and never with
 * `prefers-reduced-motion: reduce`. The styles live in layout.css under `[data-reveal]`.
 *
 * @param delay Stagger in ms, e.g. `reveal(i * 60)` for list items.
 */
export function reveal(delay = 0): Attachment<HTMLElement> {
	return (node) => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		if (node.getBoundingClientRect().top < innerHeight) return;

		node.style.setProperty('--reveal-delay', `${delay}ms`);
		node.dataset.reveal = 'hidden';

		const observer = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				node.dataset.reveal = 'shown';
				observer.disconnect();
			},
			{ rootMargin: '0px 0px -10% 0px' }
		);
		observer.observe(node);

		return () => observer.disconnect();
	};
}
