<!-- Static form mock: no action yet, the real one comes with ticket 10 (dopyt). -->
<script lang="ts">
	import { KONCEPT_CONTENT as C } from '$lib/content/koncept';
	import PageIntro from '../PageIntro.svelte';

	const FIELDS = [
		{ id: 'name', label: 'Meno', type: 'text', required: true, autocomplete: 'name' },
		{ id: 'phone', label: 'Telefón', type: 'tel', required: true, autocomplete: 'tel' },
		{ id: 'email', label: 'E-mail', type: 'email', required: false, autocomplete: 'email' },
		{
			id: 'place',
			label: 'Lokalita',
			type: 'text',
			required: false,
			autocomplete: 'address-level2'
		}
	] as const;
	const input =
		'mt-2 block min-h-12 w-full rounded-md border border-border bg-background px-4 text-base text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary';
</script>

<svelte:head>
	<title>Kontakt · Koncept D · BKS Obkladačské práce</title>
</svelte:head>

<main>
	<PageIntro title="Kontakt" lead={C.ctaBand.text} />
	<section
		class="mx-auto grid max-w-[1296px] gap-12 px-4 pt-16 pb-24 md:grid-cols-12 md:px-16 md:pt-24 md:pb-40"
	>
		<div class="md:col-span-5">
			<a
				href={C.contact.phoneHref}
				class="text-[32px] font-medium tracking-[-0.03em] underline-offset-8 hover:underline md:text-[40px]"
				>{C.contact.phone}</a
			>
			<p class="mt-2">
				<a
					href="mailto:{C.contact.email}"
					class="text-lg text-muted-foreground underline-offset-4 hover:underline"
					>{C.contact.email}</a
				>
			</p>
			<p class="mt-8 text-base text-muted-foreground">Pôsobíme: {C.contact.area}</p>
		</div>

		<form
			class="rounded-md bg-surface p-6 md:col-span-7 md:p-8"
			onsubmit={(e) => e.preventDefault()}
		>
			<div class="grid gap-6 sm:grid-cols-2">
				{#each FIELDS as f (f.id)}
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
					Čo potrebujete <span aria-hidden="true">*</span>
					<textarea id="message" name="message" rows="5" required class="{input} py-3"></textarea>
				</label>
				<label class="flex items-start gap-3 text-base text-muted-foreground sm:col-span-2">
					<input type="checkbox" required class="mt-1 size-5 accent-brand" />
					Súhlasím so spracovaním osobných údajov na účel odpovede na dopyt.
				</label>
			</div>
			<button
				type="submit"
				class="mt-8 inline-flex min-h-12 items-center rounded-full bg-brand px-6 text-base font-medium text-primary-foreground transition-colors duration-200 ease-out hover:bg-brand-hover"
				>Odoslať dopyt</button
			>
		</form>
	</section>
</main>
