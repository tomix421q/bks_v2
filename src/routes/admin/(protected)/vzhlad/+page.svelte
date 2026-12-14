<script lang="ts">
	import { Image as ImageIcon, Stamp } from '@lucide/svelte';
	import { ADMIN_APPEARANCE_PAGE as P, ADMIN_SECTIONS } from '$lib/content/admin';
	import { DEFAULT_LOGO_SRC, PHOTOS } from '$lib/content/site';
	import { FORM_KEYS } from '$lib/utils/adminForm';
	import AdminImageForm from '$lib/components/organism/AdminImageForm.svelte';
	import AdminSection from '$lib/components/organism/AdminSection.svelte';

	let { data, form } = $props();
</script>

<AdminSection title={ADMIN_SECTIONS.appearance.title} icon={ADMIN_SECTIONS.appearance.icon}>
	<div class="grid grid-cols-1 gap-4">
		<AdminImageForm
			action={FORM_KEYS.logo}
			heading={P.logo.heading}
			lead={P.logo.lead}
			icon={Stamp}
			previewAlt={P.logo.previewAlt}
			current={data.appearance.logo}
			fallbackSrc={DEFAULT_LOGO_SRC}
			previewClass="h-16"
			answer={form}
		/>
		<AdminImageForm
			action={FORM_KEYS.hero}
			heading={P.hero.heading}
			lead={P.hero.lead}
			icon={ImageIcon}
			previewAlt={P.hero.previewAlt}
			current={data.appearance.hero}
			fallbackSrc={PHOTOS[0].src}
			previewClass="aspect-[4/5] w-24 object-cover"
			answer={form}
		/>
		{#each P.aboutPhotos as about, i (i)}
			<AdminImageForm
				action={FORM_KEYS.aboutPhoto(i as 0 | 1)}
				heading={about.heading}
				lead={about.lead}
				icon={ImageIcon}
				previewAlt={about.previewAlt}
				current={data.appearance.about[i]}
				fallbackSrc={PHOTOS[i + 1].src}
				previewClass="aspect-[3/4] w-24 object-cover"
				answer={form}
			/>
		{/each}
	</div>
</AdminSection>
