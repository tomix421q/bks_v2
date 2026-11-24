<script lang="ts">
	import { COMPANY, PAGES, UI_TEXT, pageTitle } from '$lib/content/site';
	import PageIntro from '$lib/components/atoms/PageIntro.svelte';
	import ContactForm from '$lib/components/organism/ContactForm.svelte';

	const P = PAGES.contact;
</script>

<svelte:head>
	<title>{pageTitle(P.title)}</title>
</svelte:head>

<PageIntro title={P.title} lead={P.lead} />

<section class="page-container grid gap-12 pt-16 pb-24 md:grid-cols-12 md:pt-24 md:pb-40">
	<div class="md:col-span-5">
		<a
			href={COMPANY.phoneHref}
			class="focus-ring text-heading tabular-nums underline-offset-8 hover:underline"
			>{COMPANY.phone}</a
		>
		<p class="mt-2">
			<a
				href="mailto:{COMPANY.email}"
				class="focus-ring text-lg text-muted-foreground underline-offset-4 hover:underline"
				>{COMPANY.email}</a
			>
		</p>
		<p class="mt-8 text-base text-muted-foreground">
			{UI_TEXT.footer.areaPrefix}
			{COMPANY.area}
		</p>
	</div>
	<ContactForm class="md:col-span-7" />
</section>
