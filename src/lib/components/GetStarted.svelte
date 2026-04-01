<script lang="ts">
	import RevealOnScroll from './RevealOnScroll.svelte';
	import { plugins, pluginColorMap } from '$lib/data/plugins';

	const coreProject = {
		name: 'Portlama',
		tagline: 'The core tunneling platform. All plugins build on this.',
		color: '#22d3ee',
		docs: 'https://lamalibre.github.io/portlama/',
		github: 'https://github.com/lamalibre/portlama'
	};

	const featured = plugins.filter((p) =>
		['shell', 'sync', 'herd', 'gate', 'caravana', 'uyarlama'].includes(p.id)
	);
</script>

<section id="get-started" class="relative px-6 py-28">
	<div class="mx-auto max-w-5xl">
		<RevealOnScroll>
			<h2 class="font-mono text-3xl font-semibold text-zinc-100 tracking-tight sm:text-4xl">
				Get Started
			</h2>
		</RevealOnScroll>

		<RevealOnScroll delay={120}>
			<p class="mt-4 max-w-2xl text-lg text-zinc-400 leading-relaxed">
				Each plugin has its own installer, desktop app, and CLI. No Portlama required — every plugin works standalone.
				Check each project's quickstart guide to get up and running.
			</p>
		</RevealOnScroll>

		<RevealOnScroll delay={240}>
			<div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				<!-- Portlama (Core) -->
				<div class="rounded-xl border border-zinc-800 bg-zinc-900 p-6 flex flex-col">
					<h3 class="font-mono text-sm font-semibold text-cyan-400 mb-2">Portlama (Core)</h3>
					<p class="text-xs text-zinc-500 leading-relaxed mb-4 flex-1">{coreProject.tagline}</p>
					<div class="flex gap-2">
						<a
							href={coreProject.docs}
							target="_blank"
							rel="noopener noreferrer"
							class="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/30 bg-cyan-400/5 px-3 py-1.5 font-mono text-[11px] font-medium text-cyan-400 hover:bg-cyan-400/10 transition-colors"
						>
							Quickstart &rarr;
						</a>
						<a
							href={coreProject.github}
							target="_blank"
							rel="noopener noreferrer"
							class="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 px-3 py-1.5 font-mono text-[11px] font-medium text-zinc-400 hover:text-zinc-200 hover:border-zinc-500 transition-colors"
						>
							<svg viewBox="0 0 24 24" class="h-3.5 w-3.5" fill="currentColor">
								<path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
							</svg>
							Repo
						</a>
					</div>
				</div>

				<!-- Plugin cards -->
				{#each featured as plugin}
					{@const color = pluginColorMap[plugin.color] ?? '#a1a1aa'}
					<div class="rounded-xl border border-zinc-800 bg-zinc-900 p-6 flex flex-col">
						<h3 class="font-mono text-sm font-semibold mb-2" style="color: {color}">{plugin.name}</h3>
						<p class="text-xs text-zinc-500 leading-relaxed mb-4 flex-1">{plugin.tagline}</p>
						<div class="flex gap-2">
							<a
								href={plugin.docs}
								target="_blank"
								rel="noopener noreferrer"
								class="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/30 bg-cyan-400/5 px-3 py-1.5 font-mono text-[11px] font-medium text-cyan-400 hover:bg-cyan-400/10 transition-colors"
							>
								Quickstart &rarr;
							</a>
							<a
								href={plugin.github}
								target="_blank"
								rel="noopener noreferrer"
								class="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 px-3 py-1.5 font-mono text-[11px] font-medium text-zinc-400 hover:text-zinc-200 hover:border-zinc-500 transition-colors"
							>
								<svg viewBox="0 0 24 24" class="h-3.5 w-3.5" fill="currentColor">
									<path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
								</svg>
								Repo
							</a>
						</div>
					</div>
				{/each}
			</div>
		</RevealOnScroll>
	</div>
</section>
