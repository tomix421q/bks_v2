<!--
	Company contact block shared by the footer and the contact page: the phone number as a
	large light figure, e-mail, service area and social links. Anything missing in the company
	details is left out, so the block never shows an empty label.
-->
<script lang="ts">
	import { UI_TEXT, type CompanyInfo } from '$lib/content/site';
	import { cn } from '$lib/utils';
	import Button from '$lib/components/atoms/Button.svelte';

	let { company, class: className }: { company: CompanyInfo; class?: string } = $props();

	const social = $derived(
		[
			{ label: UI_TEXT.social.facebook, href: company.facebookUrl },
			{ label: UI_TEXT.social.instagram, href: company.instagramUrl }
		].filter((s): s is { label: string; href: string } => !!s.href)
	);
</script>

<address class={cn('flex flex-col not-italic', className)}>
	{#if company.phone}
		<a
			href={company.phone.href}
			class="self-start link-underline text-[clamp(1.75rem,0.6rem+2.6vw,3rem)] leading-[1.1] font-semibold tracking-[-0.03em] whitespace-nowrap tabular-nums focus-ring"
			>{company.phone.display}</a
		>
	{/if}
	{#if company.email}
		<a
			href="mailto:{company.email}"
			class="touch-target mt-3 self-start link-underline text-base break-all text-muted-foreground focus-ring md:text-lg"
			>{company.email}</a
		>
	{/if}
	<p class="mt-5 border-t border-hairline pt-5 text-[0.9375rem] text-muted-foreground">
		{UI_TEXT.footer.areaPrefix}
		<span class="text-foreground">{company.serviceArea}</span>
	</p>
	{#if social.length}
		<div class="mt-4 flex flex-wrap gap-x-7 gap-y-1">
			{#each social as s (s.label)}
				<Button href={s.href} variant="line" target="_blank" rel="noopener">{s.label}</Button>
			{/each}
		</div>
	{/if}
</address>
