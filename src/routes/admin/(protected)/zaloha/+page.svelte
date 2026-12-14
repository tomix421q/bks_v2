<script lang="ts">
	import { Download, RotateCcw } from '@lucide/svelte';
	import { ADMIN_BACKUP_PAGE as P, ADMIN_SECTIONS } from '$lib/content/admin';
	import AdminPanel from '$lib/components/atoms/AdminPanel.svelte';
	import Button from '$lib/components/atoms/Button.svelte';
	import AdminSection from '$lib/components/organism/AdminSection.svelte';
</script>

<AdminSection title={ADMIN_SECTIONS.backup.title} icon={ADMIN_SECTIONS.backup.icon}>
	<div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
		<AdminPanel heading={P.download.heading} lead={P.download.lead} icon={Download}>
			<ul class="list-disc pl-5 text-sm text-muted-foreground">
				{#each P.download.contents as item (item)}
					<li>{item}</li>
				{/each}
			</ul>
			<p class="mt-2 text-xs text-muted-foreground">{P.download.photosNote}</p>
			<Button href={P.fileHref} download variant="solid" size="sm" class="mt-4">
				<Download class="size-4" aria-hidden="true" />
				{P.download.button}
			</Button>
		</AdminPanel>

		<AdminPanel heading={P.restore.heading} lead={P.restore.lead} icon={RotateCcw}>
			<ol class="list-decimal pl-5 text-sm">
				{#each P.restore.steps as step (step)}
					<li class="mt-1">{step}</li>
				{/each}
			</ol>
			<p class="mt-2 text-xs text-muted-foreground">{P.restore.moveHint}</p>
		</AdminPanel>
	</div>
</AdminSection>
