<script lang="ts">
	import InfraDiagram from './InfraDiagram.svelte';
	import AccessDiagram from './AccessDiagram.svelte';
	import InteractionsDiagram from './InteractionsDiagram.svelte';
	import type { DiagramTab } from './types';

	let {
		currentStep,
		diagramTab = $bindable(),
		showDiagram = $bindable()
	}: {
		currentStep: number;
		diagramTab: DiagramTab;
		showDiagram: boolean;
	} = $props();
</script>

<div class="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-4 sm:p-6 min-h-[420px]">
	<div class="flex items-center justify-between mb-4">
		<!-- Tab buttons -->
		<div class="flex gap-1">
			<button
				class="rounded-md px-2.5 py-1 font-mono text-[10px] font-medium transition-colors cursor-pointer {diagramTab === 'infra' ? 'bg-zinc-800 text-zinc-200' : 'text-zinc-600 hover:text-zinc-400'}"
				onclick={() => diagramTab = 'infra'}
			>Infrastructure</button>
			<button
				class="rounded-md px-2.5 py-1 font-mono text-[10px] font-medium transition-colors cursor-pointer {diagramTab === 'access' ? 'bg-zinc-800 text-zinc-200' : 'text-zinc-600 hover:text-zinc-400'}"
				onclick={() => diagramTab = 'access'}
			>Scopes</button>
			<button
				class="rounded-md px-2.5 py-1 font-mono text-[10px] font-medium transition-colors cursor-pointer {diagramTab === 'interactions' ? 'bg-zinc-800 text-zinc-200' : 'text-zinc-600 hover:text-zinc-400'}"
				onclick={() => diagramTab = 'interactions'}
			>Interactions</button>
		</div>
		<button
			class="font-mono text-[10px] text-zinc-600 hover:text-zinc-400 transition-colors cursor-pointer"
			onclick={() => showDiagram = !showDiagram}
		>{showDiagram ? 'hide' : 'show'}</button>
	</div>

	{#if showDiagram}
		{#if diagramTab === 'infra'}
			<InfraDiagram {currentStep} />
		{:else if diagramTab === 'access'}
			<AccessDiagram {currentStep} />
		{:else}
			<InteractionsDiagram {currentStep} />
		{/if}
	{/if}
</div>
