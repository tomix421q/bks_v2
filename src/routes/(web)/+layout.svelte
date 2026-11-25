<!-- Public website shell. The admin area has its own layout without the header and footer. -->
<script lang="ts">
	import SiteHeader from '$lib/components/organism/SiteHeader.svelte';
	import SiteFooter from '$lib/components/organism/SiteFooter.svelte';
	import AdminCorner from '$lib/components/organism/AdminCorner.svelte';
	import MarbleBackdrop from '$lib/components/atoms/MarbleBackdrop.svelte';

	let { data, children } = $props();
</script>

<MarbleBackdrop />
<SiteHeader company={data.content.company} logo={data.appearance.logo ?? undefined} />
<main>
	{@render children()}
</main>
<SiteFooter company={data.content.company} />
<AdminCorner isAdmin={data.isAdmin} />
