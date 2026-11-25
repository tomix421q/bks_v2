<script lang="ts">
	import { ADMIN_TEXTS_PAGE as P } from '$lib/content/admin';
	import AdminList from '$lib/components/organism/AdminList.svelte';

	let { data, form } = $props();
</script>

<div class="grid grid-cols-1 gap-4">
	<AdminList kind="services" text={P.lists.services} items={data.services} answer={form} />
	<AdminList kind="extras" text={P.lists.extras} items={data.extras} answer={form} />
</div>
