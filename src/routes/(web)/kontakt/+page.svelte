<script lang="ts">
	import { PAGES } from '$lib/content/site';
	import PageIntro from '$lib/components/atoms/PageIntro.svelte';
	import SeoHead from '$lib/components/atoms/SeoHead.svelte';
	import ContactDetails from '$lib/components/organism/ContactDetails.svelte';
	import ContactForm from '$lib/components/organism/ContactForm.svelte';

	let { data, form } = $props();

	const P = PAGES.contact;
	const company = $derived(data.content.company);
</script>

<SeoHead seo={data.seo} title={P.seoTitle} description={P.description} />

<PageIntro title={P.title} lead={P.lead} />

<section class="page-container grid gap-12 pt-after-intro pb-section-lg md:grid-cols-12">
	<ContactDetails {company} class="md:col-span-5" />
	<ContactForm {form} {company} class="md:col-span-7" />
</section>
