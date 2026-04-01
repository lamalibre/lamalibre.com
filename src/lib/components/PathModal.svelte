<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		children: Snippet;
		onclose: () => void;
	}

	let { children, onclose }: Props = $props();
	let open = $state(false);
	let modal: HTMLDivElement;

	$effect(() => {
		// Animate in on next frame
		requestAnimationFrame(() => (open = true));
		document.body.style.overflow = 'hidden';

		const onKey = (e: KeyboardEvent) => {
			if (e.key === 'Escape') handleClose();
		};
		document.addEventListener('keydown', onKey);

		return () => {
			document.body.style.overflow = '';
			document.removeEventListener('keydown', onKey);
		};
	});

	function handleClose() {
		open = false;
		setTimeout(onclose, 350);
	}

	function onBackdropClick(e: MouseEvent) {
		if (e.target === modal) handleClose();
	}
</script>

<!-- svelte-ignore a11y_no_static_element_interactions a11y_interactive_supports_focus -->
<div
	bind:this={modal}
	class="fixed inset-0 z-[200] overflow-y-auto overflow-x-hidden transition-opacity duration-300 {open
		? 'opacity-100'
		: 'opacity-0'}"
	style="background: rgba(9, 9, 11, 0.92); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px)"
	role="dialog"
	aria-modal="true"
	tabindex="-1"
	onclick={onBackdropClick}
	onkeydown={(e) => { if (e.key === 'Escape') handleClose(); }}
>
	<!-- Close button -->
	<button
		onclick={handleClose}
		class="fixed right-6 top-6 z-[210] flex h-12 w-12 items-center justify-center rounded-xl border border-zinc-700 bg-transparent text-zinc-400 transition-all hover:border-cyan-400 hover:text-cyan-400 hover:scale-105 sm:right-8 sm:top-8"
		aria-label="Close"
	>
		<svg viewBox="0 0 24 24" class="h-7 w-7" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
			<line x1="5" y1="5" x2="19" y2="19" />
			<line x1="19" y1="5" x2="5" y2="19" />
		</svg>
	</button>

	{@render children()}
</div>
