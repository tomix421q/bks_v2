<!--
	Counts every number inside a text up from zero when it scrolls into view, keeping the rest
	of the text ("25+", "30–40 %", "160×320") (after Svelte Bits "Count Up" / Magic UI
	"Number Ticker", driven by motion). SSR and no-JS show the final text; the count only runs
	when the element starts below the fold and motion is allowed.
-->
<script lang="ts">
	import { animate, inView } from 'motion';

	let { value, class: className }: { value: string; class?: string } = $props();

	const parts = $derived(value.split(/(\d+)/));
	let progress = $state(1);

	const shown = $derived(
		progress === 1
			? value
			: parts.map((p, i) => (i % 2 ? String(Math.round(Number(p) * progress)) : p)).join('')
	);

	const count = (node: HTMLElement) => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		if (node.getBoundingClientRect().top < innerHeight) return;
		progress = 0;
		return inView(
			node,
			() => {
				animate(0, 1, {
					duration: 1.6,
					ease: [0.22, 1, 0.36, 1],
					onUpdate: (v) => (progress = v)
				});
			},
			{ margin: '0px 0px -10% 0px' }
		);
	};
</script>

<!-- Screen readers get the final value once; the changing digits are hidden from them. -->
<span {@attach count} class="tabular-nums {className ?? ''}">
	<span class="sr-only">{value}</span>
	<span aria-hidden="true">{shown}</span>
</span>
