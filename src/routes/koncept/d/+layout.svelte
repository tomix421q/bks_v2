<script lang="ts">
	import { KONCEPT_CONTENT as C } from '$lib/content/koncept';
	import DNav from './DNav.svelte';
	import Pill from './Pill.svelte';

	let { children } = $props();
	const year = new Date().getFullYear();
	const small = 'text-sm text-muted-foreground underline-offset-4 hover:underline';
</script>

<div class="koncept-d text-foreground">
	<DNav />
	{@render children()}

	<!-- Contact footer, after the "Get in touch" block of the reference. -->
	<footer class="bg-surface">
		<div class="mx-auto max-w-[1296px] px-4 pt-16 pb-12 md:px-16 md:pt-24">
			<p class="text-base text-muted-foreground">Ozvite sa</p>
			<a
				href={C.contact.phoneHref}
				class="mt-2 inline-block text-[36px] leading-tight font-medium tracking-[-0.03em] underline-offset-8 hover:underline md:text-[56px]"
				>{C.contact.phone}</a
			>
			<p class="mt-1">
				<a
					href="mailto:{C.contact.email}"
					class="text-lg text-muted-foreground underline-offset-4 hover:underline md:text-xl"
					>{C.contact.email}</a
				>
			</p>
			<div class="mt-6 flex flex-wrap gap-3">
				<Pill href={C.cta.href} primary>{C.cta.primary}</Pill>
				{#each C.footer.social as s (s.label)}
					<Pill href={s.href}>{s.label}</Pill>
				{/each}
			</div>

			<div class="mt-16 flex flex-col gap-2 text-sm text-muted-foreground">
				<p>© {year} {C.footer.company} · Pôsobíme: {C.contact.area}</p>
				<p><a href="/" class={small}>{C.footer.privacy}</a></p>
			</div>
		</div>
	</footer>
</div>
