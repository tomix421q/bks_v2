<!--
	Footer: the "Ozvite sa" block in one large glass card over the marble. Left the invitation
	(a statement with the light sapphire accent) and the main action, right the contact details. Then the
	legal line.
-->
<script lang="ts">
	import { COMPANY, ROUTES, UI_TEXT, type CompanyInfo } from '$lib/content/site';
	import Button from '$lib/components/atoms/Button.svelte';
	import Eyebrow from '$lib/components/atoms/Eyebrow.svelte';
	import GlassCard from '$lib/components/atoms/GlassCard.svelte';
	import Reveal from '$lib/components/atoms/Reveal.svelte';
	import SplitHeading from '$lib/components/atoms/SplitHeading.svelte';
	import ContactDetails from './ContactDetails.svelte';

	let { company }: { company: CompanyInfo } = $props();

	const year = new Date().getFullYear();
</script>

<footer class="page-container pb-10">
	<Reveal>
		<GlassCard
			interactive
			class="grid gap-12 px-6 py-10 md:grid-cols-12 md:gap-8 md:px-12 md:py-16"
		>
			<div class="md:col-span-7">
				<Eyebrow text={UI_TEXT.footer.heading} />
				<SplitHeading
					as="h2"
					text={UI_TEXT.footer.title}
					accent={1}
					animate={false}
					class="mt-5 max-w-[14ch] text-statement"
				/>
				<Button href={ROUTES.contact} size="lg" arrow class="mt-10 w-full sm:w-auto"
					>{UI_TEXT.cta.primary}</Button
				>
			</div>
			<ContactDetails {company} class="md:col-span-5 md:self-end" />
		</GlassCard>
	</Reveal>

	<div
		class="mt-8 flex flex-col gap-2 px-2 text-sm text-muted-foreground sm:flex-row sm:justify-between"
	>
		<p>© {year} {COMPANY.name}</p>
		<p>
			<a href={ROUTES.privacy} class="link-underline focus-ring">{UI_TEXT.footer.privacy}</a>
		</p>
	</div>
</footer>
