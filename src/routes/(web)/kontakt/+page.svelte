<script lang="ts">
	import { PAGES, pageTitle } from '$lib/content/site';
	import PageIntro from '$lib/components/atoms/PageIntro.svelte';
	import ContactDetails from '$lib/components/organism/ContactDetails.svelte';
	import ContactForm from '$lib/components/organism/ContactForm.svelte';

	let { data, form } = $props();

	const P = PAGES.contact;
	const company = $derived(data.content.company);
</script>

<svelte:head>
	<title>{pageTitle(P.title)}</title>
</svelte:head>

<PageIntro title={P.title} lead={P.lead} />

<section class="page-container grid gap-12 pt-section pb-section-lg md:grid-cols-12">
	<ContactDetails {company} class="md:col-span-5" />
	<ContactForm {form} {company} class="md:col-span-7" />
</section>
