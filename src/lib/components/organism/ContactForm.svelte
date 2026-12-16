<!--
	Inquiry form. Posts to the Kontakt page action, so it works without JS; with JS `enhance`
	adds the "Odosielam…" state. Field errors come from the server (`novalidate`: the browser's own
	bubbles would hide them), focus goes to the first invalid field. After a successful send the
	form is replaced by a confirmation; sending problems show a message with the company phone.
-->
<script lang="ts">
	import { enhance } from '$app/forms';
	import { tick } from 'svelte';
	import type { SubmitFunction } from '@sveltejs/kit';
	import {
		INQUIRY_HONEYPOT_FIELD,
		INQUIRY_UI as T,
		type InquiryFormState
	} from '$lib/content/inquiry';
	import { CONTACT_FORM as F, ROUTES, type CompanyInfo } from '$lib/content/site';
	import Button from '$lib/components/atoms/Button.svelte';
	import FormField from '$lib/components/atoms/FormField.svelte';
	import { bindPrepositions } from '$lib/utils/prepositions';
	import CircleCheck from '@lucide/svelte/icons/circle-check';
	import LoaderCircle from '@lucide/svelte/icons/loader-circle';

	type Props = {
		/** The page's `form`: result of the last submit, undefined before the first one. */
		form?: InquiryFormState | null;
		company: CompanyInfo;
		class?: string;
	};

	let { form, company, class: className = '' }: Props = $props();

	// The last word before the privacy link ("v") wraps together with the link, never alone.
	const consentBefore = bindPrepositions(T.consentBefore).replace(/ $/, ' ');

	let submitting = $state(false);
	let formElement = $state<HTMLFormElement>();

	const invalid = $derived(form?.status === 'invalid' ? form : undefined);
	const errors = $derived(invalid?.errors ?? {});
	const values = $derived(invalid?.values);
	const problem = $derived(
		form?.status === 'rate_limited'
			? T.rateLimited
			: form?.status === 'send_failed'
				? T.sendFailed
				: undefined
	);

	const submit: SubmitFunction = () => {
		submitting = true;
		return async ({ update }) => {
			await update({ reset: false });
			submitting = false;
		};
	};

	// After a failed submit the first invalid field gets the focus (with and without JS enhancement).
	$effect(() => {
		if (!invalid) return;
		void tick().then(() =>
			formElement?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
		);
	});
</script>

<div class={className}>
	{#if form?.status === 'ok'}
		<div role="status" tabindex="-1" class="flex items-start gap-4 py-6">
			<CircleCheck class="mt-1 size-6 shrink-0 text-success" aria-hidden="true" />
			<div>
				<h2 class="type-display text-[clamp(1.75rem,3vw,2.5rem)]">{T.success.title}</h2>
				<p class="mt-3 max-w-[48ch] text-lg text-muted-foreground">{T.success.text}</p>
			</div>
		</div>
	{:else}
		<form method="POST" novalidate use:enhance={submit} bind:this={formElement}>
			<div class="grid gap-6 sm:grid-cols-2">
				{#each F.fields as f (f.id)}
					<FormField
						id={f.id}
						name={f.id}
						label={f.label}
						type={f.type}
						autocomplete={f.autocomplete}
						required={f.required}
						requiredMark={f.required}
						value={values?.[f.id] ?? ''}
						error={errors[f.id]}
					/>
				{/each}
				<FormField
					id="message"
					name="message"
					label={F.message}
					multiline
					rows={5}
					required
					requiredMark
					value={values?.message ?? ''}
					error={errors.message}
					class="sm:col-span-2"
				/>
				<div class="sm:col-span-2">
					<label class="flex items-start gap-3 text-base text-muted-foreground">
						<input
							type="checkbox"
							name="consent"
							required
							checked={values?.consent ?? false}
							aria-invalid={errors.consent ? 'true' : undefined}
							aria-describedby={errors.consent ? 'consent-error' : undefined}
							class="mt-1 size-5 shrink-0 accent-brand"
						/>
						<span
							>{consentBefore}<a
								href={ROUTES.privacy}
								target="_blank"
								rel="noopener"
								class="link-underline text-foreground focus-ring">{T.consentLink}</a
							>{T.consentAfter}</span
						>
					</label>
					{#if errors.consent}
						<p id="consent-error" role="alert" class="mt-2 text-sm text-destructive">
							{errors.consent}
						</p>
					{/if}
				</div>
				<!-- Honeypot: people never see or reach it, bots fill it. -->
				<div aria-hidden="true" class="absolute -left-[9999px] h-0 w-0 overflow-hidden">
					<label>
						{T.honeypotLabel}
						<input type="text" name={INQUIRY_HONEYPOT_FIELD} tabindex="-1" autocomplete="off" />
					</label>
				</div>
			</div>

			{#if invalid}
				<p role="alert" class="mt-6 text-base text-destructive">{T.errorSummary}</p>
			{/if}
			{#if problem}
				<p role="alert" class="mt-6 text-base text-destructive">
					{problem}
					{#if company.phone}
						{T.callPrefix}
						<a href={company.phone.href} class="link-underline font-medium focus-ring"
							>{company.phone.display}</a
						>.
					{/if}
				</p>
			{/if}

			<Button type="submit" variant="tile" class="mt-8 max-sm:w-full" disabled={submitting}>
				{#if submitting}
					<LoaderCircle class="mr-2 inline size-4 animate-spin" aria-hidden="true" />
				{/if}
				{submitting ? T.submitting : F.submit}
			</Button>
			<p class="mt-3 text-sm text-muted-foreground">{T.submitHint}</p>
		</form>
	{/if}
</div>
