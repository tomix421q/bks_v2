<script lang="ts">
	import { enhance } from '$app/forms';
	import { House } from '@lucide/svelte';
	import { ADMIN_TEXTS_PAGE as P } from '$lib/content/admin';
	import { FORM_KEYS, formState } from '$lib/utils/adminForm';
	import { saveStatus } from '$lib/utils/saveStatus.svelte';
	import AdminPanel from '$lib/components/atoms/AdminPanel.svelte';
	import SaveButton from '$lib/components/atoms/SaveButton.svelte';
	import AdminFields from '$lib/components/organism/AdminFields.svelte';
	import AdminList from '$lib/components/organism/AdminList.svelte';

	let { data, form } = $props();

	const save = saveStatus();
	const intro = $derived(formState(form, FORM_KEYS.texts, data.texts));
</script>

<div class="grid grid-cols-1 gap-4">
	<AdminPanel heading={P.intro.heading} lead={P.intro.lead} icon={House}>
		<form method="POST" action="?/texts" data-save-key={FORM_KEYS.texts} use:enhance={save.submit}>
			<AdminFields idPrefix={FORM_KEYS.texts} fields={P.intro.fields} {...intro} />
			<SaveButton status={save.statusOf(FORM_KEYS.texts, form)} class="mt-4" />
		</form>
	</AdminPanel>

	<AdminList kind="facts" text={P.lists.facts} items={data.facts} answer={form} />
</div>
