<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		children: Snippet;
		delay?: number;
		class?: string;
		threshold?: number;
	}

	let { children, delay = 0, class: className = '', threshold = 0.2 }: Props = $props();
	let el: HTMLDivElement;
	let visible = $state(false);

	$effect(() => {
		if (!el) return;
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						visible = true;
						observer.disconnect();
					}
				}
			},
			{ threshold }
		);
		observer.observe(el);
		return () => observer.disconnect();
	});
</script>

<div
	bind:this={el}
	class="reveal {className}"
	class:visible
	style={delay ? `transition-delay: ${delay}ms` : undefined}
>
	{@render children()}
</div>
