<!--
	Multi-file photo upload of the admin gallery. With JS the files go one by one to the `?/upload`
	action, so every file shows its own status (čaká / nahráva sa / hotovo / chyba) and one failing
	file does not stop the others. Without JS it is a plain multipart form; the page then shows the
	per-file results the action answered with.
-->
<script lang="ts">
	import { deserialize } from '$app/forms';
	import { invalidateAll } from '$app/navigation';
	import { ADMIN_GALLERY_PAGE as P } from '$lib/content/admin';
	import AdminPanel from '$lib/components/atoms/AdminPanel.svelte';
	import Button from '$lib/components/atoms/Button.svelte';
	import { FIELD_INPUT_CLASS } from '$lib/components/atoms/field';
	import { cn } from '$lib/utils';

	type Status = keyof typeof P.status;
	type Item = { name: string; status: Status; error?: string };
	type Answer = {
		form?: string;
		error?: string;
		results?: { name: string; ok: boolean; error?: string }[];
	} | null;

	let { answer }: { answer: Answer | undefined } = $props();

	let items = $state<Item[]>([]);
	let busy = $state(false);
	let input = $state<HTMLInputElement>();

	// The answer of a submit without JS; with JS the page keeps its own `items`.
	const serverItems = $derived<Item[]>(
		answer?.form === 'upload'
			? (answer.results ?? []).map((r) => ({
					name: r.name,
					status: r.ok ? 'done' : 'error',
					error: r.error
				}))
			: []
	);
	const shown = $derived(items.length ? items : serverItems);
	const serverError = $derived(answer?.form === 'upload' ? answer.error : undefined);

	const count = (status: Status) => shown.filter((i) => i.status === status).length;
	const finished = $derived(count('done') + count('error'));
	const idle = $derived(!busy && shown.length > 0 && finished === shown.length);

	/** Sends one file and returns an error message, or `undefined` when it was stored. */
	async function uploadOne(file: File): Promise<string | undefined> {
		const body = new FormData();
		body.append('files', file);
		try {
			const response = await fetch('?/upload', {
				method: 'POST',
				body,
				headers: { 'x-sveltekit-action': 'true' }
			});
			const result = deserialize(await response.text());
			if (result.type === 'success') {
				const outcome = (result.data as Answer)?.results?.[0];
				return outcome?.ok ? undefined : (outcome?.error ?? P.uploadFailed);
			}
			if (result.type === 'failure') return (result.data as Answer)?.error ?? P.uploadFailed;
		} catch {
			// Network error: fall through to the generic message.
		}
		return P.uploadFailed;
	}

	async function submit(event: SubmitEvent) {
		const files = Array.from(input?.files ?? []);
		if (!files.length || busy) return;
		event.preventDefault();

		busy = true;
		items = files.map((f) => ({ name: f.name, status: 'waiting' }));
		for (const [i, file] of files.entries()) {
			items[i].status = 'uploading';
			const error = await uploadOne(file);
			items[i].status = error ? 'error' : 'done';
			items[i].error = error;
		}
		if (input) input.value = '';
		busy = false;
		await invalidateAll();
	}
</script>

<AdminPanel heading={P.uploadHeading} lead={P.uploadLead}>
	<form method="POST" action="?/upload" enctype="multipart/form-data" onsubmit={submit}>
		<label class="block text-base font-medium" for="gallery-files">{P.fileLabel}</label>
		<p class="mt-1 text-sm text-muted-foreground">{P.fileHint}</p>
		<input
			bind:this={input}
			id="gallery-files"
			type="file"
			name="files"
			multiple
			required
			disabled={busy}
			accept="image/*,image/heic,image/heif"
			aria-invalid={serverError ? 'true' : undefined}
			aria-describedby={serverError ? 'gallery-files-error' : undefined}
			class={cn(
				FIELD_INPUT_CLASS,
				'cursor-pointer py-2.5 file:mr-4 file:cursor-pointer file:rounded-full file:border-0 file:bg-secondary file:px-4 file:py-1.5 file:text-sm file:font-medium file:text-secondary-foreground'
			)}
		/>
		{#if serverError}
			<p id="gallery-files-error" role="alert" class="mt-2 text-sm text-destructive">
				{serverError}
			</p>
		{/if}
		<Button type="submit" size="sm" disabled={busy} class="mt-4">
			{busy ? P.uploading : P.submit}
		</Button>
	</form>

	{#if shown.length}
		<div class="mt-6" aria-live="polite">
			<progress
				class="h-2 w-full overflow-hidden rounded-full accent-primary"
				aria-label={P.progressLabel}
				value={finished}
				max={shown.length}
			></progress>
			{#if idle}
				<p class="mt-2 text-sm font-medium" role="status">
					{P.summary(count('done'), count('error'))}
				</p>
			{/if}
			<ul class="mt-3 divide-y divide-border text-sm">
				{#each shown as item, i (i)}
					<li class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-2">
						<span class="min-w-0 break-all">{item.name}</span>
						<span
							class={item.status === 'error'
								? 'font-medium text-destructive'
								: 'text-muted-foreground'}>{P.status[item.status]}</span
						>
						{#if item.error}
							<span class="w-full text-destructive">{item.error}</span>
						{/if}
					</li>
				{/each}
			</ul>
		</div>
	{/if}
</AdminPanel>
