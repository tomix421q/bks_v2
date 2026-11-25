<!--
	Upload form of one image on the Vzhľad page, as one compact row: small preview of the current
	image (with a note while the default is used) next to a file picker and the save button. Without
	JS it is a plain multipart form; with JS the file input is cleared after a successful upload.
-->
<script lang="ts">
	import type { Component } from 'svelte';
	import { enhance } from '$app/forms';
	import { ImagePlus } from '@lucide/svelte';
	import { ADMIN_APPEARANCE_PAGE as P } from '$lib/content/admin';
	import type { AdminFormAnswer } from '$lib/utils/adminForm';
	import { saveStatus } from '$lib/utils/saveStatus.svelte';
	import { cn } from '$lib/utils';
	import AdminPanel from '$lib/components/atoms/AdminPanel.svelte';
	import FilePicker from '$lib/components/atoms/FilePicker.svelte';
	import SaveButton from '$lib/components/atoms/SaveButton.svelte';

	type Props = {
		/** Name of the form action (`?/<action>`) and key of the form in the page. */
		action: string;
		heading: string;
		lead: string;
		icon: Component<{ class?: string; 'aria-hidden'?: 'true' }>;
		previewAlt: string;
		/** Current image, `null` while the default is used. */
		current: { src: string; srcset?: string } | null;
		/** Image shown (with a note) until the owner uploads one. */
		fallbackSrc: string;
		/** Box of the preview, e.g. the crop the public page uses. */
		previewClass: string;
		answer: AdminFormAnswer | null | undefined;
	};

	let {
		action,
		heading,
		lead,
		icon,
		previewAlt,
		current,
		fallbackSrc,
		previewClass,
		answer
	}: Props = $props();

	const save = saveStatus();
	const error = $derived(answer?.form === action ? answer.errors?.file : undefined);
</script>

<AdminPanel {heading} {lead} {icon}>
	<div class="flex flex-col gap-4 sm:flex-row sm:items-center">
		<figure class="m-0 shrink-0">
			<img
				src={current?.src ?? fallbackSrc}
				srcset={current?.srcset}
				sizes="160px"
				alt={previewAlt}
				class={cn(
					'max-w-full rounded-lg border border-border bg-card object-contain',
					previewClass
				)}
			/>
			{#if !current}
				<figcaption class="mt-1 text-xs text-muted-foreground">{P.defaultNote}</figcaption>
			{/if}
		</figure>

		<form
			method="POST"
			action="?/{action}"
			enctype="multipart/form-data"
			data-save-key={action}
			data-reset-on-save
			use:enhance={save.submit}
			class="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-start"
		>
			<FilePicker
				id="{action}-file"
				name="file"
				label={P.replace}
				hint={P.fileHint}
				accept="image/jpeg,image/png,image/webp,image/avif,image/heic,image/heif"
				icon={ImagePlus}
				required
				{error}
				class="min-w-0 flex-1"
			/>
			<SaveButton status={save.statusOf(action, answer)} class="sm:min-h-[4.25rem]" />
		</form>
	</div>
</AdminPanel>
