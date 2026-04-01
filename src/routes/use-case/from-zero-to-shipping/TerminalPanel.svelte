<script lang="ts">
	let {
		lines,
		isTyping,
		onskip
	}: {
		lines: string[];
		isTyping: boolean;
		onskip: () => void;
	} = $props();
</script>

<div class="rounded-2xl border border-zinc-800 bg-zinc-950 p-4 sm:p-5 flex-1 min-h-[260px] overflow-hidden">
	<div class="flex items-center justify-between mb-3">
		<div class="flex items-center gap-2">
			<div class="flex gap-1.5">
				<div class="h-2.5 w-2.5 rounded-full bg-red-500/50"></div>
				<div class="h-2.5 w-2.5 rounded-full bg-yellow-500/50"></div>
				<div class="h-2.5 w-2.5 rounded-full bg-green-500/50"></div>
			</div>
			<span class="ml-2 font-mono text-[10px] text-zinc-600">novacraft — setup</span>
		</div>
		{#if isTyping}
			<button
				class="font-mono text-[10px] text-zinc-600 hover:text-zinc-400 transition-colors cursor-pointer"
				onclick={onskip}
			>skip →</button>
		{/if}
	</div>
	<div class="terminal-scroll font-mono text-xs leading-relaxed overflow-y-auto max-h-[320px] sm:max-h-[400px]">
		{#each lines as line}
			<div class="whitespace-pre-wrap {
				line.startsWith('#') ? 'text-zinc-600' :
				line.startsWith('$') ? 'text-emerald-400' :
				line.startsWith('  ◆') ? 'text-cyan-400' :
				line.startsWith('  ◇') ? 'text-zinc-400' :
				line.startsWith('  └') ? 'text-cyan-400' :
				line.startsWith('  │') ? 'text-zinc-600' :
				line.startsWith('  →') ? 'text-amber-400' :
				line.startsWith('[') ? 'text-zinc-500' :
				line.includes('✓') ? 'text-emerald-400' :
				line.includes('✗') ? 'text-red-400/60' :
				line.includes('████') ? 'text-violet-400' :
				'text-zinc-400'
			}">{line}</div>
		{/each}
		{#if isTyping}
			<span class="inline-block w-2 h-4 bg-cyan-400 animate-pulse ml-0.5"></span>
		{/if}
	</div>
</div>

<style>
	.terminal-scroll {
		scrollbar-width: thin;
		scrollbar-color: #27272a transparent;
	}
	.terminal-scroll::-webkit-scrollbar {
		width: 6px;
	}
	.terminal-scroll::-webkit-scrollbar-track {
		background: transparent;
	}
	.terminal-scroll::-webkit-scrollbar-thumb {
		background: #27272a;
		border-radius: 3px;
	}
	.terminal-scroll::-webkit-scrollbar-thumb:hover {
		background: #3f3f46;
	}
</style>
