<script lang="ts">
	import { ADMIN_APPEARANCE_PAGE as P, ADMIN_SECTIONS } from '$lib/content/admin';
	import { DEFAULT_LOGO_SRC, PHOTOS } from '$lib/content/site';
	import { FORM_KEYS } from '$lib/utils/adminForm';
	import AdminImageForm from '$lib/components/organism/AdminImageForm.svelte';
	import AdminSection from '$lib/components/organism/AdminSection.svelte';

	let { data, form } = $props();
</script>

<AdminSection title={ADMIN_SECTIONS.appearance.title}>
	<div class="grid gap-6">
		<AdminImageForm
			action={FORM_KEYS.logo}
			heading={P.logo.heading}
			lead={P.logo.lead}
			previewAlt={P.logo.previewAlt}
			current={data.appearance.logo}
			fallbackSrc={DEFAULT_LOGO_SRC}
			previewClass="h-24"
			answer={form}
		/>
		<AdminImageForm
			action={FORM_KEYS.hero}
			heading={P.hero.heading}
			lead={P.hero.lead}
			previewAlt={P.hero.previewAlt}
			current={data.appearance.hero}
			fallbackSrc={PHOTOS[0].src}
			previewClass="aspect-[4/5] w-60 object-cover"
			answer={form}
		/>
	</div>
</AdminSection>
