<!-- Inquiry form, look only. Sending (action, validation, honeypot, rate-limit) comes with ticket 10. -->
<script lang="ts">
	import { CONTACT_FORM as F } from '$lib/content/site';
	import Button from '$lib/components/atoms/Button.svelte';
	import GlassCard from '$lib/components/atoms/GlassCard.svelte';

	let { class: className = '' }: { class?: string } = $props();

	const input =
		'mt-2 block min-h-12 w-full rounded-xl border border-input bg-background/70 px-4 text-base font-normal text-foreground outline-none transition-[border-color,box-shadow] duration-200 ease-out hover:border-muted-foreground/40 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30';
</script>

<GlassCard class="p-6 md:p-8 {className}">
	<form onsubmit={(e) => e.preventDefault()}>
		<div class="grid gap-6 sm:grid-cols-2">
			{#each F.fields as f (f.id)}
				<label class="block text-base font-medium" for={f.id}>
					{f.label}{#if f.required}<span aria-hidden="true"> *</span>{/if}
					<input
						id={f.id}
						name={f.id}
						type={f.type}
						required={f.required}
						autocomplete={f.autocomplete}
						class={input}
					/>
				</label>
			{/each}
			<label class="block text-base font-medium sm:col-span-2" for="message">
				{F.message} <span aria-hidden="true">*</span>
				<textarea id="message" name="message" rows="5" required class="{input} py-3"></textarea>
			</label>
			<label class="flex items-start gap-3 text-base text-muted-foreground sm:col-span-2">
				<input type="checkbox" name="consent" required class="mt-1 size-5 shrink-0 accent-brand" />
				{F.consent}
			</label>
		</div>
		<Button type="submit" size="lg" arrow class="mt-8">{F.submit}</Button>
	</form>
</GlassCard>
