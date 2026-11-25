<script lang="ts">
	import { Download } from '@lucide/svelte';
	import { ADMIN_BACKUP_PAGE as P, ADMIN_SECTIONS } from '$lib/content/admin';
	import AdminPanel from '$lib/components/atoms/AdminPanel.svelte';
	import Button from '$lib/components/atoms/Button.svelte';
	import AdminSection from '$lib/components/organism/AdminSection.svelte';
</script>

<AdminSection title={ADMIN_SECTIONS.backup.title}>
	<div class="grid gap-6">
		<AdminPanel heading={P.download.heading} lead={P.download.lead}>
			<h3 class="text-base font-semibold">{P.download.contentsHeading}</h3>
			<ul class="mt-2 list-disc pl-5 text-base text-muted-foreground">
				{#each P.download.contents as item (item)}
					<li>{item}</li>
				{/each}
			</ul>
			<p class="mt-3 text-base text-muted-foreground">{P.download.photosNote}</p>
			<Button href={P.fileHref} download class="mt-6">
				<Download class="size-4" aria-hidden="true" />
				{P.download.button}
			</Button>
		</AdminPanel>

		<AdminPanel heading={P.restore.heading} lead={P.restore.lead}>
			<ol class="list-decimal pl-5 text-base">
				{#each P.restore.steps as step (step)}
					<li class="mt-1">{step}</li>
				{/each}
			</ol>
			<p class="mt-3 text-base text-muted-foreground">{P.restore.moveHint}</p>
		</AdminPanel>
	</div>
</AdminSection>
