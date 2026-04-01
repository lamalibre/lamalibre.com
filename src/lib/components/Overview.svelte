<script lang="ts">
	import RevealOnScroll from './RevealOnScroll.svelte';
	import { plugins } from '$lib/data/plugins';
	import { pluginColorMap } from '$lib/data/plugins';

	const coreColor = pluginColorMap['cyan']!;
</script>

<section id="overview" class="relative px-6 py-28">
	<div class="mx-auto max-w-5xl">
		<RevealOnScroll>
			<h2 class="font-mono text-3xl font-semibold text-zinc-100 tracking-tight sm:text-4xl">
				What is Lamalibre?
			</h2>
		</RevealOnScroll>

		<RevealOnScroll delay={120}>
			<p class="mt-4 max-w-2xl text-lg text-zinc-400 leading-relaxed">
				A collection of <strong class="text-zinc-200">independent plugins</strong> built around a
				secure tunneling core. Each solves a specific infrastructure problem. Together, they form a
				<span class="text-cyan-400">harmonious system</span>.
			</p>
		</RevealOnScroll>

		<RevealOnScroll delay={240}>
			<div class="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-5">
				<!-- Portlama (core) -->
				<div
					class="flex flex-col items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-zinc-600 hover:shadow-lg hover:shadow-black/30"
				>
					<svg viewBox="0 0 40 40" class="h-10 w-10" aria-hidden="true">
						<circle cx="20" cy="20" r="16" fill="none" stroke={coreColor} stroke-width="2" />
						<circle cx="20" cy="20" r="5" fill={coreColor} />
					</svg>
					<span class="font-mono text-xs font-semibold text-zinc-200">Portlama</span>
					<span class="text-[10px] text-zinc-500">Core</span>
				</div>

				{#each plugins as plugin}
					{@const color = pluginColorMap[plugin.color] ?? '#a1a1aa'}
					<div
						class="flex flex-col items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-zinc-600 hover:shadow-lg hover:shadow-black/30"
					>
						<div
							class="flex h-10 w-10 items-center justify-center rounded-lg"
							style="background: {color}10; border: 1px solid {color}30"
						>
							<span class="font-mono text-sm font-bold" style="color: {color}">
								{plugin.name.charAt(0)}
							</span>
						</div>
						<span class="font-mono text-xs font-semibold text-zinc-200">{plugin.name}</span>
						<span class="text-[10px] text-zinc-500">{plugin.role}</span>
					</div>
				{/each}
			</div>
		</RevealOnScroll>
	</div>
</section>
