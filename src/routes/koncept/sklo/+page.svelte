<!--
	Temporary prototype (ticket 19): the real home hero and a photo grid with tilt and grain,
	each switchable. Delete this route once Tomáš decides. Toolbar texts stay inline on purpose,
	because the route is temporary and not part of the public site.
-->
<script lang="ts">
	import { PHOTOS, ROUTES, UI_TEXT, pageTitle } from '$lib/content/site';
	import GlassPanel from '$lib/components/atoms/GlassPanel.svelte';
	import PageIntro from '$lib/components/atoms/PageIntro.svelte';
	import PhotoCollage from '$lib/components/organism/PhotoCollage.svelte';
	import WorkGrid from '$lib/components/organism/WorkGrid.svelte';
	import { tilt } from '$lib/attachments/tilt';
	import Grain from './Grain.svelte';

	let { data } = $props();

	const collage = [PHOTOS[0], PHOTOS[2], PHOTOS[1], PHOTOS[3]];
	// Collage photo links and gallery card links (PhotoTile renders an <a>).
	const TILT_TARGETS = '[data-parallax] > a, li figure > a';

	let tiltOn = $state(true);
	let grainOn = $state(true);

	const toggles = $derived([
		{ label: 'Tilt', on: tiltOn, toggle: () => (tiltOn = !tiltOn) },
		{ label: 'Zrnitosť', on: grainOn, toggle: () => (grainOn = !grainOn) }
	]);
</script>

<svelte:head>
	<title>{pageTitle('Koncept: sklo')}</title>
	<meta name="robots" content="noindex, nofollow" />
</svelte:head>

{#if grainOn}<Grain />{/if}

<!-- Keyed so the attachment re-binds when the toggle changes. -->
{#key tiltOn}
	<div {@attach tiltOn ? tilt({ selector: TILT_TARGETS }) : undefined}>
		<PhotoCollage
			photos={collage}
			label={UI_TEXT.collageLabel}
			href={ROUTES.gallery}
			cta={{ href: ROUTES.contact, label: UI_TEXT.cta.primary }}
		>
			{#snippet intro()}
				<PageIntro title={data.content.tagline} lead={data.content.introText} />
			{/snippet}
		</PhotoCollage>

		<section class="page-container mt-section pb-section-lg">
			<WorkGrid photos={PHOTOS.slice(0, 6)} href={ROUTES.gallery} />
		</section>
	</div>
{/key}

<GlassPanel
	role="group"
	aria-label="Prepínače efektov"
	class="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 gap-1 rounded-full p-1"
>
	{#each toggles as t (t.label)}
		<button
			type="button"
			aria-pressed={t.on}
			onclick={t.toggle}
			class="inline-flex min-h-11 items-center rounded-full px-4 text-sm text-muted-foreground focus-ring transition-colors duration-200 ease-out aria-pressed:bg-card aria-pressed:text-foreground"
		>
			{t.label}: {t.on ? 'zap.' : 'vyp.'}
		</button>
	{/each}
</GlassPanel>
