<!--
	Skylight (direction Lesk, spec § 4.1): sunlight from a slanted window falling on the stone
	wall, fixed behind all content on the public web.
	- One parallelogram of light (`transform: skewX`, the `skew` property does not exist) with soft
	  edges from two intersected masks, never a blur filter.
	- Inside it the tile grout shows, counter-skewed so it stays square to the wall. It fades out
	  over the first 80vh of scrolling so it never competes with the hairlines of the content.
	- A soft band is the shadow of the window bar (a hard line read as a scratch over the text).
	- The patch drifts for 70 s like the sun and pauses while the tab is hidden.
	Only transform and opacity animate. With reduced motion everything stands still; without
	scroll timelines the grout just stays.
-->
<script lang="ts">
	let paused = $state(false);

	$effect(() => {
		const onVisibility = () => (paused = document.hidden);
		onVisibility();
		document.addEventListener('visibilitychange', onVisibility);
		return () => document.removeEventListener('visibilitychange', onVisibility);
	});
</script>

<div class="skylight" class:paused aria-hidden="true">
	<span class="sun"><span class="grout"></span><span class="mullion"></span></span>
</div>

<style>
	.skylight {
		position: fixed;
		inset: 0;
		z-index: -5;
		overflow: hidden;
		pointer-events: none;
	}

	.sun {
		position: absolute;
		top: -10vh;
		left: 8vw;
		width: clamp(22rem, 52vw, 52rem);
		height: 125vh;
		background: var(--light);
		opacity: 0.9;
		transform: skewX(-28deg);
		mask-image:
			linear-gradient(to right, transparent, black 9%, black 91%, transparent),
			linear-gradient(to bottom, transparent, black 14%, black 70%, transparent);
		mask-composite: intersect;
		-webkit-mask-composite: source-in;
	}

	.grout {
		--line: oklch(0.72 0.006 70 / 0.35);
		position: absolute;
		inset: 0;
		scale: 1.6;
		transform: skewX(28deg);
		background-image:
			repeating-linear-gradient(
				to right,
				transparent 0 calc(7.5rem - 1px),
				var(--line) calc(7.5rem - 1px) 7.5rem
			),
			repeating-linear-gradient(
				to bottom,
				transparent 0 calc(15rem - 1px),
				var(--line) calc(15rem - 1px) 15rem
			);
	}

	/* On a narrow screen a single joint crosses the header and the text and reads as a scratch:
	   there the grout is only a hint and the light carries the effect. */
	@media (max-width: 899px) {
		.grout {
			--line: oklch(0.72 0.006 70 / 0.12);
		}
	}

	.mullion {
		position: absolute;
		inset-block: 0;
		left: 58%;
		width: 5rem;
		background: linear-gradient(
			to right,
			transparent,
			oklch(from var(--background) l c h / 0.45),
			transparent
		);
	}

	/* The grout fades with the scroll; with reduced motion it stays as it is (spec § 8). */
	@supports (animation-timeline: scroll()) {
		@media (prefers-reduced-motion: no-preference) {
			.grout {
				animation: grout-out linear both;
				animation-timeline: scroll(root);
				animation-range: 0 80vh;
			}
		}
	}

	@media (prefers-reduced-motion: no-preference) {
		.sun {
			animation: drift 70s ease-in-out infinite alternate;
		}
		.paused .sun {
			animation-play-state: paused;
		}
	}

	@keyframes grout-out {
		to {
			opacity: 0;
		}
	}

	@keyframes drift {
		from {
			translate: -12vw 0;
			opacity: 0.75;
		}
		to {
			translate: 22vw 4vh;
			opacity: 0.95;
		}
	}
</style>
