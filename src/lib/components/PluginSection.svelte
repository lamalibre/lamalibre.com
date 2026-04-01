<script lang="ts">
	import RevealOnScroll from './RevealOnScroll.svelte';
	import PathModal from './PathModal.svelte';
	import { plugins, pluginColorMap } from '$lib/data/plugins';

	let openPlugin: string | null = $state(null);

	function close() {
		openPlugin = null;
	}

	function getStatusClass(status: string): string {
		if (status === 'complete') return 'bg-emerald-400/10 border-emerald-400/30 text-emerald-400';
		if (status === 'progress') return 'bg-amber-400/10 border-amber-400/30 text-amber-400';
		return 'bg-zinc-700/10 border-zinc-700/30 text-zinc-500';
	}

	function getStatusLabel(status: string): string {
		if (status === 'complete') return 'Complete';
		if (status === 'progress') return 'In Progress';
		return 'Planned';
	}
</script>

<section id="plugins" class="relative px-6 py-28">
	<div class="mx-auto max-w-5xl">
		<RevealOnScroll>
			<h2 class="font-mono text-3xl font-semibold text-zinc-100 tracking-tight sm:text-4xl">
				The Plugins
			</h2>
		</RevealOnScroll>

		<RevealOnScroll delay={120}>
			<p class="mt-4 max-w-2xl text-lg text-zinc-400 leading-relaxed">
				Each plugin solves a specific problem. Click any card to explore.
			</p>
		</RevealOnScroll>

		<RevealOnScroll delay={240}>
			<div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				{#each plugins as plugin}
					{@const color = pluginColorMap[plugin.color] ?? '#a1a1aa'}
					<button
						onclick={() => (openPlugin = plugin.id)}
						class="group flex flex-col items-start gap-3 rounded-xl border border-zinc-800 bg-zinc-900 p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-zinc-600 hover:shadow-xl hover:shadow-black/30"
					>
						<div class="flex w-full items-center justify-between">
							<div class="flex items-center gap-3">
								<div
									class="flex h-10 w-10 items-center justify-center rounded-lg"
									style="background: {color}12; border: 1px solid {color}30"
								>
									<span class="font-mono text-base font-bold" style="color: {color}">
										{plugin.name.charAt(0)}
									</span>
								</div>
								<div>
									<h3 class="font-mono text-sm font-semibold text-zinc-200">{plugin.name}</h3>
									<p class="text-xs text-zinc-500">{plugin.role}</p>
								</div>
							</div>
							<span
								class="rounded px-2 py-0.5 font-mono text-[10px] font-medium border {getStatusClass(plugin.status)}"
							>
								{getStatusLabel(plugin.status)}
							</span>
						</div>
						<p class="text-sm text-zinc-400 leading-relaxed">{plugin.tagline}</p>
						<span
							class="mt-auto font-mono text-xs text-zinc-600 group-hover:text-cyan-400 transition-colors"
							>Explore &rarr;</span
						>
					</button>
				{/each}
			</div>
		</RevealOnScroll>
	</div>
</section>

<!-- Plugin detail modal -->
{#if openPlugin}
	{@const plugin = plugins.find((p) => p.id === openPlugin)}
	{#if plugin}
		{@const color = pluginColorMap[plugin.color] ?? '#a1a1aa'}
		<PathModal onclose={close}>
			<div class="mx-auto max-w-3xl px-6 py-20">
				<div class="flex flex-wrap items-center gap-5 mb-8">
					<div
						class="flex h-16 w-16 items-center justify-center rounded-2xl"
						style="background: {color}12; border: 1px solid {color}30"
					>
						<span class="font-mono text-2xl font-bold" style="color: {color}">
							{plugin.name.charAt(0)}
						</span>
					</div>
					<div>
						<h2 class="font-mono text-3xl font-bold text-zinc-100 sm:text-4xl">{plugin.name}</h2>
						<p class="mt-1 text-lg text-zinc-400">{plugin.tagline}</p>
					</div>
					<span
						class="ml-auto rounded-md border px-3 py-1 font-mono text-xs font-medium {getStatusClass(plugin.status)}"
					>
						{getStatusLabel(plugin.status)}
					</span>
				</div>

				<p class="text-base text-zinc-400 leading-relaxed mb-10">{plugin.description}</p>

				<div class="space-y-3">
					{#each plugin.features as feature}
						<div
							class="rounded-lg border border-zinc-800 bg-zinc-900 px-5 py-3.5 text-sm text-zinc-300"
						>
							<span class="mr-2 text-cyan-400">&rarr;</span>{feature}
						</div>
					{/each}
				</div>

				<div class="mt-10 flex flex-wrap gap-3">
					<a
						href={plugin.github}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex items-center gap-2 rounded-lg border border-zinc-700 px-4 py-2 font-mono text-xs font-medium text-zinc-300 hover:border-zinc-500 hover:text-zinc-100 transition-colors"
					>
						<svg viewBox="0 0 24 24" class="h-4 w-4" fill="currentColor">
							<path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
						</svg>
						Repository
					</a>
					<a
						href={plugin.docs}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex items-center gap-2 rounded-lg border border-cyan-400/30 bg-cyan-400/5 px-4 py-2 font-mono text-xs font-medium text-cyan-400 hover:bg-cyan-400/10 transition-colors"
					>
						<svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2">
							<path d="M4 19.5A2.5 2.5 0 016.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" />
						</svg>
						Documentation
					</a>
				</div>
			</div>
		</PathModal>
	{/if}
{/if}
