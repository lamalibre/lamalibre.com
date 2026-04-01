<script lang="ts">
	import type { Step } from './types';
	import { pluginColorMap } from './types';

	let { step }: { step: Step } = $props();
</script>

<div class="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-4 sm:p-6">
	<div class="flex items-start justify-between gap-4">
		<div>
			<span class="font-mono text-xs font-medium text-cyan-400">{step.phase}</span>
			<h2 class="mt-1 font-mono text-lg font-semibold text-zinc-100 sm:text-xl">{step.title}</h2>
			<p class="mt-2 text-sm text-zinc-400 leading-relaxed">{step.description}</p>
		</div>
	</div>
	{#if step.plugins.length > 0}
		<div class="mt-4 flex flex-wrap gap-1.5">
			{#each step.plugins as plugin}
				<span
					class="rounded-md px-2 py-0.5 font-mono text-[10px] font-medium"
					style="color: {pluginColorMap[plugin] ?? '#a1a1aa'}; background: {pluginColorMap[plugin] ?? '#a1a1aa'}15"
				>{plugin}</span>
			{/each}
		</div>
	{/if}
</div>
