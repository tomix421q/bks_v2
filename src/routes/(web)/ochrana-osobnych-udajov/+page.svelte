<script lang="ts">
	import { PRIVACY_PAGE as P } from '$lib/content/privacy';
	import { ROUTES } from '$lib/content/site';
	import PageIntro from '$lib/components/atoms/PageIntro.svelte';
	import SeoHead from '$lib/components/atoms/SeoHead.svelte';

	let { data } = $props();

	const c = $derived(data.controller);
	const sections = $derived(P.sections(c));
</script>

<SeoHead seo={data.seo} title={P.title} description={P.description} />

<PageIntro title={P.title} lead={P.lead} />

<div class="web-container pt-after-intro pb-section-lg">
	<article class="max-w-3xl">
		{#each sections as s (s.heading)}
			<section class="mb-10">
				<h2 class="text-2xl font-semibold">{s.heading}</h2>
				{#each s.paragraphs as p (p)}
					<p class="mt-3 text-lg leading-relaxed text-muted-foreground">{p}</p>
				{/each}
				{#if s.list}
					<ul class="mt-3 list-disc pl-6 text-lg leading-relaxed text-muted-foreground">
						{#each s.list as item (item)}
							<li class="mb-1">{item}</li>
						{/each}
					</ul>
				{/if}
			</section>
		{/each}

		<section>
			<h2 class="text-2xl font-semibold">{P.contactHeading}</h2>
			<address class="mt-3 text-lg leading-relaxed text-muted-foreground not-italic">
				{#if c.email}
					<p>
						{P.contactLabels.email}:
						<a href="mailto:{c.email}" class="link-underline text-foreground focus-ring"
							>{c.email}</a
						>
					</p>
				{/if}
				{#if c.phone}
					<p>{P.contactLabels.phone}: <span class="text-foreground">{c.phone}</span></p>
				{/if}
			</address>
			<p class="mt-8">
				<a href={ROUTES.contact} class="link-underline text-foreground focus-ring">{P.backToForm}</a
				>
			</p>
		</section>
	</article>
</div>
