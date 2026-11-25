<!--
	Small glass dialog on the native `popover` attribute: opened by any button with
	`popovertarget={id}`, closed by Escape, a click outside or „Zrušiť“. Works without JS.
	`actions` sits next to „Zrušiť“ in the footer; a submit button there points to its form
	with the `form` attribute.
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import { ADMIN_TEXT } from '$lib/content/admin';
	import Button from './Button.svelte';

	let {
		id,
		element = $bindable(),
		children,
		actions
	}: {
		id: string;
		/** The popover element, e.g. to close it after a successful save (`hidePopover()`). */
		element?: HTMLElement;
		children: Snippet;
		actions: Snippet;
	} = $props();
</script>

<div
	{id}
	popover="auto"
	bind:this={element}
	class="m-auto w-[min(24rem,calc(100vw-2rem))] rounded-2xl glass p-4 text-foreground glass-strong backdrop:bg-foreground/25 backdrop:backdrop-blur-[2px]"
>
	{@render children()}
	<div class="mt-4 flex items-center justify-end gap-2">
		<Button variant="link" size="xs" popovertarget={id} popovertargetaction="hide">
			{ADMIN_TEXT.cancel}
		</Button>
		{@render actions()}
	</div>
</div>
