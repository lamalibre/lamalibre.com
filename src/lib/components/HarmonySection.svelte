<script lang="ts">
	import RevealOnScroll from './RevealOnScroll.svelte';
	import PathModal from './PathModal.svelte';

	let showModal = $state(false);

	const flowSteps = [
		{ name: 'Sync', label: 'Delivers code', color: '#a78bfa' },
		{ name: 'Nerd', label: 'Analyzes it', color: '#2dd4bf' },
		{ name: 'Uyarlama', label: 'Indexes & trains', color: '#f472b6' },
		{ name: 'Herd', label: 'Pools inference', color: '#fbbf24' },
		{ name: 'Shepherd', label: 'Orchestrates', color: '#38bdf8' },
		{ name: 'Caravana', label: 'Builds features', color: '#fb923c' }
	];

	const sharedDna = [
		{ title: 'Runtime', tags: ['Node.js 22+', 'TypeScript Strict', 'ES Modules'] },
		{ title: 'Server', tags: ['Fastify 5', 'Zod Validation', 'WebSocket'] },
		{ title: 'Desktop', tags: ['Tauri v2', 'Svelte 5 Runes', 'Tailwind'] },
		{ title: 'Security', tags: ['mTLS', 'node-forge CA', 'Atomic Writes'] },
		{ title: 'Testing', tags: ['Multipass VMs', 'MCP Infrastructure', 'E2E Clusters'] },
		{ title: 'Conventions', tags: ['Conventional Commits', 'No any', 'execa Arrays'] }
	];
</script>

<section id="harmony" class="relative px-6 py-28">
	<div class="mx-auto max-w-5xl">
		<RevealOnScroll>
			<h2 class="font-mono text-3xl font-semibold text-zinc-100 tracking-tight sm:text-4xl">
				The Harmony
			</h2>
		</RevealOnScroll>

		<RevealOnScroll delay={120}>
			<p class="mt-4 max-w-2xl text-lg text-zinc-400 leading-relaxed">
				Each plugin feeds into the next. Your code is synced, analyzed, indexed, understood — then
				AI builds the next feature.
			</p>
		</RevealOnScroll>

		<!-- Flow preview -->
		<RevealOnScroll delay={240}>
			<div class="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
				{#each flowSteps as step, i}
					<div
						class="flex flex-col items-center gap-1 rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 sm:px-5 sm:py-4"
					>
						<span class="font-mono text-sm font-semibold" style="color: {step.color}"
							>{step.name}</span
						>
						<span class="text-[10px] text-zinc-500">{step.label}</span>
					</div>
					{#if i < flowSteps.length - 1}
						<svg class="h-4 w-4 shrink-0 text-zinc-700" viewBox="0 0 16 16" fill="currentColor">
							<path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2" />
						</svg>
					{/if}
				{/each}
			</div>
		</RevealOnScroll>

		<RevealOnScroll delay={360}>
			<div class="mt-8 flex justify-center">
				<button
					onclick={() => (showModal = true)}
					class="rounded-lg border border-cyan-400/30 bg-cyan-400/5 px-5 py-2 font-mono text-xs font-medium text-cyan-400 hover:bg-cyan-400/10 transition-colors"
				>
					Explore the full picture &rarr;
				</button>
			</div>
		</RevealOnScroll>
	</div>
</section>

{#if showModal}
	<PathModal onclose={() => (showModal = false)}>
		<div class="mx-auto max-w-4xl px-6 py-20">
			<h2 class="font-mono text-2xl font-bold text-zinc-100 mb-4">The Intelligence Chain</h2>
			<p class="text-base text-zinc-400 leading-relaxed mb-10">
				Sync delivers your codebase. Nerd understands its structure. Uyarlama indexes it for
				retrieval. Herd pools inference across machines. Shepherd manages the workflow. Caravana
				executes autonomously.
			</p>

			<!-- Detailed flow -->
			<div class="space-y-3 mb-16">
				{#each flowSteps as step, i}
					<div class="flex items-center gap-4">
						<span
							class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold"
							style="background: {step.color}15; color: {step.color}">{i + 1}</span
						>
						<div
							class="flex-1 rounded-lg border border-zinc-800 bg-zinc-900 px-5 py-3"
							style="border-left: 3px solid {step.color}"
						>
							<span class="font-mono text-sm font-semibold" style="color: {step.color}"
								>{step.name}</span
							>
							<span class="ml-3 text-sm text-zinc-400">{step.label}</span>
						</div>
					</div>
				{/each}
			</div>

			<!-- Shared DNA -->
			<h3 class="font-mono text-xl font-bold text-zinc-100 mb-6">Shared DNA</h3>
			<p class="text-sm text-zinc-400 mb-8">
				Every plugin shares the same foundation. This is what makes the harmony possible.
			</p>
			<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				{#each sharedDna as strand}
					<div class="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
						<h4
							class="mb-3 font-mono text-[11px] font-semibold uppercase tracking-widest text-zinc-400"
						>
							{strand.title}
						</h4>
						<div class="flex flex-wrap gap-1.5">
							{#each strand.tags as tag}
								<span class="rounded bg-zinc-800 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
									>{tag}</span
								>
							{/each}
						</div>
					</div>
				{/each}
			</div>
		</div>
	</PathModal>
{/if}
