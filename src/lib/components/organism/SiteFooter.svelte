<!-- Footer with the "Ozvite sa" contact block: big phone number, e-mail, pill actions, legal line. -->
<script lang="ts">
	import { COMPANY, ROUTES, UI_TEXT } from '$lib/content/site';
	import Pill from '$lib/components/atoms/Pill.svelte';

	const year = new Date().getFullYear();
</script>

<footer class="bg-surface">
	<div class="page-container pt-16 pb-12 md:pt-24">
		<p class="text-base text-muted-foreground">{UI_TEXT.footer.heading}</p>
		<a
			href={COMPANY.phoneHref}
			class="focus-ring mt-2 inline-block text-[36px] leading-tight font-medium tracking-[-0.03em] tabular-nums underline-offset-8 hover:underline md:text-[56px]"
			>{COMPANY.phone}</a
		>
		<p class="mt-1">
			<a
				href="mailto:{COMPANY.email}"
				class="focus-ring text-lg text-muted-foreground underline-offset-4 hover:underline md:text-xl"
				>{COMPANY.email}</a
			>
		</p>
		<div class="mt-6 flex flex-wrap gap-3">
			<Pill href={ROUTES.contact} primary>{UI_TEXT.cta.primary}</Pill>
			{#each COMPANY.social as s (s.label)}
				<Pill href={s.href}>{s.label}</Pill>
			{/each}
		</div>

		<div class="mt-16 flex flex-col gap-2 text-sm text-muted-foreground">
			<p>© {year} {COMPANY.name} · {UI_TEXT.footer.areaPrefix} {COMPANY.area}</p>
			<p>
				<a href={ROUTES.privacy} class="focus-ring underline-offset-4 hover:underline"
					>{UI_TEXT.footer.privacy}</a
				>
			</p>
		</div>
	</div>
</footer>
