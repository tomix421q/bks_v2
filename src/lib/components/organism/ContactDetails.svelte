<!--
	Company contact block shared by the footer card and the contact page: the phone number as a
	large serif figure, e-mail, service area and social links. Anything missing in the company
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
			class="self-start link-underline text-phone tabular-nums focus-ring"
			>{company.phone.display}</a
		>
	{/if}
	{#if company.email}
		<a
			href="mailto:{company.email}"
			class="mt-3 self-start link-underline text-lead break-all text-muted-foreground focus-ring"
			>{company.email}</a
		>
	{/if}
	<p class="mt-6 border-t border-hairline pt-6 text-base text-muted-foreground">
		{UI_TEXT.footer.areaPrefix}
		<span class="text-foreground">{company.serviceArea}</span>
	</p>
	{#if social.length}
		<div class="mt-6 flex flex-wrap gap-3">
			{#each social as s (s.label)}
				<Button href={s.href} variant="glass" size="sm" target="_blank" rel="noopener"
					>{s.label}</Button
				>
			{/each}
		</div>
	{/if}
</address>
