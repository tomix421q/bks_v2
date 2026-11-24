<script lang="ts">
	import { PAGES, UI_TEXT, pageTitle } from '$lib/content/site';
	import PageIntro from '$lib/components/atoms/PageIntro.svelte';
	import ContactForm from '$lib/components/organism/ContactForm.svelte';

	let { data } = $props();

	const P = PAGES.contact;
	const company = $derived(data.content.company);
</script>

<svelte:head>
	<title>{pageTitle(P.title)}</title>
</svelte:head>

<PageIntro title={P.title} lead={P.lead} />

<section class="page-container grid gap-12 pt-section pb-section-lg md:grid-cols-12">
	<div class="md:col-span-5">
		{#if company.phone}
			<a href={company.phone.href} class="link-underline text-heading tabular-nums focus-ring"
				>{company.phone.display}</a
			>
		{/if}
		{#if company.email}
			<p class="mt-2">
				<a
					href="mailto:{company.email}"
					class="link-underline text-lg text-muted-foreground focus-ring">{company.email}</a
				>
			</p>
		{/if}
		<p class="mt-8 text-base text-muted-foreground">
			{UI_TEXT.footer.areaPrefix}
			{company.serviceArea}
		</p>
	</div>
	<ContactForm class="md:col-span-7" />
</section>
