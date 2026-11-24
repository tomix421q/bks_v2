<script lang="ts">
	import { KONCEPT_CONTENT as C } from '$lib/content/koncept';

	const year = new Date().getFullYear();
	const linkClass =
		'inline-flex min-h-11 items-center text-foreground underline-offset-4 hover:underline';
</script>

<footer class="border-t border-grout bg-background">
	<div
		class="mx-auto grid max-w-[1200px] gap-8 px-4 py-12 text-base sm:grid-cols-2 md:grid-cols-4 md:px-8"
	>
		<div>
			<img src="/logo/graphicTransparent.png" alt="BKS" width="72" height="48" />
			<p class="mt-3 text-sm text-muted-foreground">{C.footer.company}</p>
		</div>
		<div>
			<h2 class="text-sm text-muted-foreground">Kontakt</h2>
			<ul class="mt-2">
				<li><a class={linkClass} href={C.contact.phoneHref}>{C.contact.phone}</a></li>
				<li><a class={linkClass} href="mailto:{C.contact.email}">{C.contact.email}</a></li>
			</ul>
		</div>
		<div>
			<h2 class="text-sm text-muted-foreground">Pôsobnosť</h2>
			<p class="mt-2 min-h-11 content-center">{C.contact.area}</p>
		</div>
		<div>
			<h2 class="text-sm text-muted-foreground">Sledujte nás</h2>
			<ul class="mt-2">
				{#each C.footer.social as s (s.label)}
					<li><a class={linkClass} href={s.href} rel="noopener">{s.label}</a></li>
				{/each}
			</ul>
		</div>
	</div>
	<div
		class="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-4 border-t border-grout px-4 py-6 text-sm text-muted-foreground md:px-8"
	>
		<span>© {year} {C.footer.company}</span>
		<a href="/" class="underline-offset-4 hover:underline">{C.footer.privacy}</a>
	</div>
</footer>
