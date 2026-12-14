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
	import { Check, CircleAlert, Clock, ImagePlus, LoaderCircle, Upload } from '@lucide/svelte';
	import AdminPanel from '$lib/components/atoms/AdminPanel.svelte';
	import Button from '$lib/components/atoms/Button.svelte';
	import FilePicker from '$lib/components/atoms/FilePicker.svelte';
	import { cn } from '$lib/utils';

	type Status = keyof typeof P.status;
	type Item = { name: string; status: Status; error?: string };
	type Answer = {
		form?: string;
		error?: string;
		results?: { name: string; ok: boolean; error?: string }[];
	} | null;

	let { answer }: { answer: Answer | undefined } = $props();

	const STATUS_ICON = {
		waiting: Clock,
		uploading: LoaderCircle,
		done: Check,
		error: CircleAlert
	} satisfies Record<Status, unknown>;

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
		input?.form?.reset();
		busy = false;
		await invalidateAll();
	}
</script>

<AdminPanel heading={P.uploadHeading} lead={P.uploadLead} icon={ImagePlus}>
	<form
		method="POST"
		action="?/upload"
		enctype="multipart/form-data"
		onsubmit={submit}
		class="flex flex-col gap-3 sm:flex-row sm:items-start"
	>
		<FilePicker
			bind:input
			id="gallery-files"
			name="files"
			label={P.fileLabel}
			hint={P.fileHint}
			accept="image/*,image/heic,image/heif"
			icon={ImagePlus}
			multiple
			required
			disabled={busy}
			error={serverError}
			picked={(files) => P.selected(files.length)}
			class="min-w-0 flex-1"
		/>
		<Button type="submit" variant="solid" size="sm" disabled={busy} class="sm:min-h-[4.25rem]">
			<Upload class="size-4" aria-hidden="true" />
			{busy ? P.uploading : P.submit}
		</Button>
	</form>

	{#if shown.length}
		<div class="mt-4" aria-live="polite">
			<progress
				class="h-1.5 w-full overflow-hidden rounded-full accent-primary"
				aria-label={P.progressLabel}
				value={finished}
				max={shown.length}
			></progress>
			{#if idle}
				<p class="mt-2 text-sm font-medium" role="status">
					{P.summary(count('done'), count('error'))}
				</p>
			{/if}
			<ul class="mt-2 max-h-56 divide-y divide-border overflow-y-auto text-sm">
				{#each shown as item, i (i)}
					{@const Icon = STATUS_ICON[item.status]}
					<li class="flex flex-wrap items-center gap-x-3 py-1.5">
						<Icon
							class={cn(
								'size-4 shrink-0',
								item.status === 'error' ? 'text-destructive' : 'text-muted-foreground',
								item.status === 'done' && 'text-success',
								item.status === 'uploading' && 'motion-safe:animate-spin'
							)}
							aria-hidden="true"
						/>
						<span class="min-w-0 flex-1 truncate">{item.name}</span>
						<span
							class={[
								'text-xs',
								item.status === 'error' ? 'font-medium text-destructive' : 'text-muted-foreground'
							]}>{P.status[item.status]}</span
						>
						{#if item.error}
							<span class="w-full pl-7 text-xs text-destructive">{item.error}</span>
						{/if}
					</li>
				{/each}
			</ul>
		</div>
	{/if}
</AdminPanel>
