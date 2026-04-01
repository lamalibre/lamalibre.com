<script lang="ts">
	import { tick } from 'svelte';
	import Phase0Intro from './Phase0Intro.svelte';
	import Phase0Team from './Phase0Team.svelte';
	import Phase0Scopes from './Phase0Scopes.svelte';
	import Phase0Hardware from './Phase0Hardware.svelte';
	import Phase0Topology from './Phase0Topology.svelte';
	import Phase0Footer from './Phase0Footer.svelte';

	let {
		subStep = $bindable(),
	}: {
		subStep: number;
	} = $props();

	const components = [Phase0Intro, Phase0Team, Phase0Scopes, Phase0Hardware, Phase0Topology, Phase0Footer];

	let CurrentComponent = $derived(components[subStep]);

	let containerEl = $state<HTMLElement | null>(null);

	// Scroll to top of section on sub-step change
	$effect(() => {
		// Access subStep to track it
		void subStep;
		tick().then(() => {
			if (containerEl) {
				const rect = containerEl.getBoundingClientRect();
				if (rect.top < 0) {
					containerEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
				}
			}
		});
	});
</script>

<!-- Transitioning section content -->
<div bind:this={containerEl}>
	{#key subStep}
		<div class="phase0-section">
			{#if CurrentComponent}
				<CurrentComponent />
			{/if}
		</div>
	{/key}
</div>

<style>
	.phase0-section {
		animation: section-in 0.45s cubic-bezier(0.22, 1, 0.36, 1);
	}
	@keyframes section-in {
		from { opacity: 0; transform: translateY(16px) scale(0.995); }
		to { opacity: 1; transform: translateY(0) scale(1); }
	}
</style>
