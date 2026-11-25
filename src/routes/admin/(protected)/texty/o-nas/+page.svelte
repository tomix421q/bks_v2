<script lang="ts">
	import { enhance } from '$app/forms';
	import { Users } from '@lucide/svelte';
	import { ADMIN_TEXTS_PAGE as P } from '$lib/content/admin';
	import { FORM_KEYS, formState } from '$lib/utils/adminForm';
	import { saveStatus } from '$lib/utils/saveStatus.svelte';
	import AdminPanel from '$lib/components/atoms/AdminPanel.svelte';
	import SaveButton from '$lib/components/atoms/SaveButton.svelte';
	import RichTextEditor from '$lib/components/organism/RichTextEditor.svelte';

	let { data, form } = $props();

	const save = saveStatus();
	const about = $derived(formState(form, FORM_KEYS.about, { aboutHtml: data.aboutHtml }));
	const error = $derived(about.errors.aboutHtml);
</script>

<AdminPanel heading={P.about.heading} lead={P.about.lead} icon={Users}>
	<form method="POST" action="?/about" data-save-key={FORM_KEYS.about} use:enhance={save.submit}>
		<p id="about-label" class="mb-1 text-sm font-medium">{P.about.label}</p>
		<RichTextEditor
			name="aboutHtml"
			value={about.values.aboutHtml}
			id="about-editor"
			labelledby="about-label"
			invalid={!!error}
			describedby={error ? 'about-error' : undefined}
		/>
		{#if error}
			<p id="about-error" role="alert" class="mt-2 text-sm text-destructive">{error}</p>
		{/if}
		<SaveButton status={save.statusOf(FORM_KEYS.about, form)} class="mt-4" />
	</form>
</AdminPanel>
