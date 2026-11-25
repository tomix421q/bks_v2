<script lang="ts" module>
	const ALLOWED_SCHEME = /^(https:|mailto:|tel:)/i;

	// The server keeps only https, mailto and tel links, so whatever the owner types is turned into one
	// of them: "firma.sk" → https, "meno@firma.sk" → mailto, "+421 900 123 456" → tel
	function toLinkHref(input: string): string {
		const url = input.trim();
		if (ALLOWED_SCHEME.test(url)) return url;
		if (/^http:/i.test(url)) return url.replace(/^http:/i, 'https:');
		if (/^[^\s@/]+@[^\s@/]+\.[^\s@/]+$/.test(url)) return `mailto:${url}`;
		if (/^\+?[\d\s/-]{6,}$/.test(url)) return `tel:${url.replace(/[\s/-]/g, '')}`;
		return `https://${url}`;
	}
</script>

<script lang="ts">
	import { Editor } from '@tiptap/core';
	import StarterKit from '@tiptap/starter-kit';
	import { Bold, Italic, Link, List, ListOrdered, Redo2, Undo2 } from '@lucide/svelte';
	import type { Component } from 'svelte';
	import { untrack } from 'svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import { RICH_TEXT_CLASS } from '$lib/components/atoms/prose';
	import { EDITOR_TEXT } from '$lib/content/editor';
	import { cn } from '$lib/utils';

	type Props = {
		/** Name of the hidden form field that carries the HTML to the form action. */
		name: string;
		/** Initial HTML; later changes of the prop are not pushed into a running editor. */
		value: string;
		/** Id of the editable area, for `aria-labelledby` or error references. */
		id?: string;
		/** Id of the element that labels the editable area. */
		labelledby?: string;
		invalid?: boolean;
		describedby?: string;
	};

	let { name, value, id, labelledby, invalid = false, describedby }: Props = $props();

	let element: HTMLDivElement | undefined = $state();
	let editor: Editor | undefined = $state();
	let html = $state(untrack(() => value));
	// Tiptap state is not reactive; bumping this after each transaction refreshes the buttons
	let revision = $state(0);

	// Accessibility attributes of the editable area; ProseMirror sets them on its contenteditable element
	const areaAttributes = $derived<Record<string, string>>({
		role: 'textbox',
		'aria-multiline': 'true',
		class: cn(RICH_TEXT_CLASS, 'min-h-48 max-w-none px-4 py-3 outline-none [&>*:last-child]:mb-0'),
		...(id ? { id } : {}),
		...(labelledby ? { 'aria-labelledby': labelledby } : {}),
		...(describedby ? { 'aria-describedby': describedby } : {}),
		...(invalid ? { 'aria-invalid': 'true' } : {})
	});

	// The editor is created once the element exists and destroyed on leave, so no listeners stay behind
	$effect(() => {
		if (!element) return;

		const instance = new Editor({
			element,
			extensions: [
				// Only the formatting the server sanitizer keeps: paragraphs, bold, italic, lists, links
				StarterKit.configure({
					heading: false,
					blockquote: false,
					code: false,
					codeBlock: false,
					horizontalRule: false,
					strike: false,
					underline: false,
					link: {
						openOnClick: false,
						autolink: true,
						defaultProtocol: 'https',
						protocols: ['mailto', 'tel'],
						isAllowedUri: (url) => ALLOWED_SCHEME.test(url),
						HTMLAttributes: { target: null, rel: 'noopener nofollow' }
					}
				})
			],
			content: untrack(() => value),
			editorProps: { attributes: untrack(() => areaAttributes) },
			onUpdate: () => (html = instance.getHTML()),
			onTransaction: () => revision++
		});

		editor = instance;
		return () => {
			instance.destroy();
			editor = undefined;
		};
	});

	// Keeps invalid/describedby in sync on the live editor without recreating it
	$effect(() => {
		const attributes = areaAttributes;
		untrack(() => editor)?.setOptions({ editorProps: { attributes } });
	});

	function setLink(instance: Editor) {
		const current = String(instance.getAttributes('link').href ?? '');
		const input = window.prompt(EDITOR_TEXT.linkPrompt, current);
		if (input === null) return;

		if (input.trim() === '') instance.chain().focus().extendMarkRange('link').unsetLink().run();
		else
			instance
				.chain()
				.focus()
				.extendMarkRange('link')
				.setLink({ href: toLinkHref(input) })
				.run();
	}

	type Tool = {
		label: string;
		icon: Component;
		run: (instance: Editor) => void;
		/** Formatting tools show whether the cursor is inside their format. */
		active?: (instance: Editor) => boolean;
		/** History tools are disabled when there is nothing to undo or redo. */
		enabled?: (instance: Editor) => boolean;
	};

	const toolGroups: Tool[][] = [
		[
			{
				label: EDITOR_TEXT.bold,
				icon: Bold,
				run: (e) => e.chain().focus().toggleBold().run(),
				active: (e) => e.isActive('bold')
			},
			{
				label: EDITOR_TEXT.italic,
				icon: Italic,
				run: (e) => e.chain().focus().toggleItalic().run(),
				active: (e) => e.isActive('italic')
			}
		],
		[
			{
				label: EDITOR_TEXT.bulletList,
				icon: List,
				run: (e) => e.chain().focus().toggleBulletList().run(),
				active: (e) => e.isActive('bulletList')
			},
			{
				label: EDITOR_TEXT.orderedList,
				icon: ListOrdered,
				run: (e) => e.chain().focus().toggleOrderedList().run(),
				active: (e) => e.isActive('orderedList')
			}
		],
		[{ label: EDITOR_TEXT.link, icon: Link, run: setLink, active: (e) => e.isActive('link') }],
		[
			{
				label: EDITOR_TEXT.undo,
				icon: Undo2,
				run: (e) => e.chain().focus().undo().run(),
				enabled: (e) => e.can().undo()
			},
			{
				label: EDITOR_TEXT.redo,
				icon: Redo2,
				run: (e) => e.chain().focus().redo().run(),
				enabled: (e) => e.can().redo()
			}
		]
	];

	// Button states per tool, recomputed after every editor transaction
	const toolStates = $derived.by(() => {
		void revision;
		return toolGroups.map((group) =>
			group.map((tool) => ({
				active: editor && tool.active ? tool.active(editor) : undefined,
				enabled: editor ? (tool.enabled?.(editor) ?? true) : false
			}))
		);
	});
</script>

<div
	class={cn(
		'mt-2 overflow-hidden rounded-xl border border-input bg-background/70 text-foreground transition-[border-color,box-shadow] duration-200 ease-out focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/30 hover:border-muted-foreground/40 motion-reduce:transition-none',
		invalid && 'border-destructive hover:border-destructive'
	)}
>
	<div
		class="flex flex-wrap items-center gap-1 border-b border-border p-1.5"
		role="toolbar"
		aria-label={EDITOR_TEXT.toolbar}
	>
		{#each toolGroups as group, groupIndex (groupIndex)}
			{#if groupIndex > 0}
				<span class="mx-1 h-5 w-px bg-border" aria-hidden="true"></span>
			{/if}
			{#each group as tool, toolIndex (tool.label)}
				{@const state = toolStates[groupIndex][toolIndex]}
				<Button
					type="button"
					variant="ghost"
					size="icon"
					title={tool.label}
					aria-label={tool.label}
					aria-pressed={state.active}
					class={cn(
						'motion-reduce:transition-none',
						state.active && 'bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary'
					)}
					disabled={!state.enabled}
					onclick={() => editor && tool.run(editor)}
				>
					<tool.icon aria-hidden="true" />
				</Button>
			{/each}
		{/each}
	</div>

	<div bind:this={element}></div>

	<!-- The editor's HTML goes to the form action through this field; the server sanitizes it before saving -->
	<input type="hidden" {name} value={html} />
</div>
