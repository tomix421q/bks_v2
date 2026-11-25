<script lang="ts">
	import { enhance } from '$app/forms';
	import { ADMIN_COMPANY_PAGE as P, ADMIN_SECTIONS } from '$lib/content/admin';
	import { FORM_KEYS, formState } from '$lib/utils/adminForm';
	import { saveStatus } from '$lib/utils/saveStatus.svelte';
	import AdminPanel from '$lib/components/atoms/AdminPanel.svelte';
	import SaveButton from '$lib/components/atoms/SaveButton.svelte';
	import AdminFields from '$lib/components/organism/AdminFields.svelte';
	import AdminSection from '$lib/components/organism/AdminSection.svelte';

	let { data, form } = $props();

	const save = saveStatus();
	const company = $derived(formState(form, FORM_KEYS.company, data.company));
</script>

<AdminSection title={ADMIN_SECTIONS.company.title} icon={ADMIN_SECTIONS.company.icon}>
	<AdminPanel heading={ADMIN_SECTIONS.company.title} lead={P.lead}>
		<form
			method="POST"
			action="?/company"
			data-save-key={FORM_KEYS.company}
			use:enhance={save.submit}
		>
			<AdminFields idPrefix="company" fields={P.fields} {...company} />
			<SaveButton status={save.statusOf(FORM_KEYS.company, form)} class="mt-4" />
		</form>
	</AdminPanel>
</AdminSection>
