<script lang="ts">
	import RevealOnScroll from './RevealOnScroll.svelte';
	import PathModal from './PathModal.svelte';

	let showModal = $state(false);
	let activeTab: 'dual' | 'anatomy' | 'security' = $state('dual');

	const layers = [
		{ name: 'Server Plugin', desc: 'Fastify 5 — integrates into Portlama or runs standalone', color: '#22d3ee' },
		{ name: 'Agent Daemon', desc: 'Local service manager — launchd on macOS, systemd on Linux', color: '#34d399' },
		{ name: 'CLI Tool', desc: 'Interactive terminal interface — @clack/prompts', color: '#fbbf24' },
		{ name: 'Desktop App', desc: 'Tauri v2 + Svelte 5 + Tailwind — native on every OS', color: '#a78bfa' },
		{ name: 'Shared Library', desc: 'Types and utilities consumed by all other packages', color: '#fb7185' },
		{ name: 'Installer', desc: 'npx create-{plugin} — esbuild bundled, zero runtime deps', color: '#fb923c' },
		{ name: 'E2E Tests', desc: 'MCP-based test infrastructure with Multipass VMs', color: '#2dd4bf' }
	];

	const securityItems = [
		{ title: 'mTLS Everywhere', desc: 'All inter-service communication uses mutual TLS. Always.' },
		{ title: 'No Hardcoded Secrets', desc: 'crypto.randomBytes for generation. Config files at 0600.' },
		{ title: 'Array-Based CLI Args', desc: 'Always execa with arrays. Never shell string interpolation.' },
		{ title: 'Atomic File Writes', desc: 'temp \u2192 fsync \u2192 rename. State is never half-written.' },
		{ title: 'Nothing in Logs', desc: 'Credentials never appear in logs, responses, or process args.' },
		{ title: 'Install --ignore-scripts', desc: 'Trust boundaries enforced. No arbitrary code at install time.' }
	];
</script>

<section id="architecture" class="relative px-6 py-28">
	<div class="mx-auto max-w-5xl">
		<RevealOnScroll>
			<h2 class="font-mono text-3xl font-semibold text-zinc-100 tracking-tight sm:text-4xl">
				Architecture
			</h2>
		</RevealOnScroll>

		<RevealOnScroll delay={120}>
			<p class="mt-4 max-w-2xl text-lg text-zinc-400 leading-relaxed">
				Every plugin follows the same patterns. Dual-mode operation, consistent structure, non-negotiable security.
			</p>
		</RevealOnScroll>

		<RevealOnScroll delay={240}>
			<div class="mt-10 grid gap-4 sm:grid-cols-3">
				<button
					onclick={() => { activeTab = 'dual'; showModal = true; }}
					class="group flex flex-col gap-3 rounded-xl border border-zinc-800 bg-zinc-900 p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-zinc-600 hover:shadow-xl hover:shadow-black/30"
				>
					<div class="flex h-12 w-12 items-center justify-center rounded-lg bg-cyan-400/10 border border-cyan-400/20">
						<svg viewBox="0 0 24 24" class="h-6 w-6" fill="none" stroke="#22d3ee" stroke-width="1.5">
							<rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><path d="M6.5 10v4M17.5 10v4" /><rect x="3" y="14" width="18" height="7" rx="1" />
						</svg>
					</div>
					<h3 class="font-mono text-sm font-semibold text-zinc-200">Dual-Mode Pattern</h3>
					<p class="text-sm text-zinc-500">Standalone or plugged in. No lock-in.</p>
					<span class="mt-auto font-mono text-xs text-zinc-600 group-hover:text-cyan-400 transition-colors">Explore &rarr;</span>
				</button>

				<button
					onclick={() => { activeTab = 'anatomy'; showModal = true; }}
					class="group flex flex-col gap-3 rounded-xl border border-zinc-800 bg-zinc-900 p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-zinc-600 hover:shadow-xl hover:shadow-black/30"
				>
					<div class="flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-400/10 border border-emerald-400/20">
						<svg viewBox="0 0 24 24" class="h-6 w-6" fill="none" stroke="#34d399" stroke-width="1.5">
							<rect x="4" y="2" width="16" height="3" rx="1" /><rect x="4" y="7" width="16" height="3" rx="1" /><rect x="4" y="12" width="16" height="3" rx="1" /><rect x="4" y="17" width="16" height="3" rx="1" />
						</svg>
					</div>
					<h3 class="font-mono text-sm font-semibold text-zinc-200">Plugin Anatomy</h3>
					<p class="text-sm text-zinc-500">7 packages, each with a clear role.</p>
					<span class="mt-auto font-mono text-xs text-zinc-600 group-hover:text-cyan-400 transition-colors">Explore &rarr;</span>
				</button>

				<button
					onclick={() => { activeTab = 'security'; showModal = true; }}
					class="group flex flex-col gap-3 rounded-xl border border-zinc-800 bg-zinc-900 p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-zinc-600 hover:shadow-xl hover:shadow-black/30"
				>
					<div class="flex h-12 w-12 items-center justify-center rounded-lg bg-rose-400/10 border border-rose-400/20">
						<svg viewBox="0 0 24 24" class="h-6 w-6" fill="none" stroke="#fb7185" stroke-width="1.5">
							<path d="M12 2L4 6v5c0 5.5 3.4 10.7 8 12 4.6-1.3 8-6.5 8-12V6l-8-4z" /><path d="M9 12l2 2 4-4" />
						</svg>
					</div>
					<h3 class="font-mono text-sm font-semibold text-zinc-200">Security Invariants</h3>
					<p class="text-sm text-zinc-500">Non-negotiable rules. No exceptions.</p>
					<span class="mt-auto font-mono text-xs text-zinc-600 group-hover:text-cyan-400 transition-colors">Explore &rarr;</span>
				</button>
			</div>
		</RevealOnScroll>
	</div>
</section>

{#if showModal}
	<PathModal onclose={() => (showModal = false)}>
		<div class="mx-auto max-w-3xl px-6 py-20">
			<!-- Tab nav -->
			<div class="flex gap-2 mb-10">
				{#each [
					{ key: 'dual', label: 'Dual-Mode' },
					{ key: 'anatomy', label: 'Anatomy' },
					{ key: 'security', label: 'Security' }
				] as tab}
					<button
						onclick={() => (activeTab = tab.key as typeof activeTab)}
						class="rounded-lg border px-4 py-2 font-mono text-xs font-medium transition-colors {activeTab === tab.key
							? 'border-cyan-400/40 bg-cyan-400/10 text-cyan-400'
							: 'border-zinc-700 text-zinc-500 hover:text-zinc-300'}"
					>
						{tab.label}
					</button>
				{/each}
			</div>

			{#if activeTab === 'dual'}
				<h2 class="font-mono text-2xl font-bold text-zinc-100 mb-4">The Dual-Mode Pattern</h2>
				<p class="text-base text-zinc-400 leading-relaxed mb-10">
					Every plugin runs in two modes. No lock-in. No dependencies until you want them.
				</p>
				<div class="grid gap-6 sm:grid-cols-2">
					<div class="rounded-xl border border-zinc-800 bg-zinc-900 p-6 text-center">
						<h3 class="font-mono text-base font-semibold text-emerald-400 mb-3">Standalone</h3>
						<p class="text-sm text-zinc-400">Own port. Own CA. Own auth.</p>
						<p class="mt-3 text-xs text-zinc-600">No Portlama required</p>
					</div>
					<div class="rounded-xl border border-cyan-400/20 bg-zinc-900 p-6 text-center">
						<h3 class="font-mono text-base font-semibold text-cyan-400 mb-3">Plugin</h3>
						<p class="text-sm text-zinc-400">mTLS. Shared auth. Admin panel.</p>
						<p class="mt-3 text-xs text-zinc-600">Integrated into Portlama</p>
					</div>
				</div>
			{:else if activeTab === 'anatomy'}
				<h2 class="font-mono text-2xl font-bold text-zinc-100 mb-4">Plugin Anatomy</h2>
				<p class="text-base text-zinc-400 leading-relaxed mb-10">
					Every plugin follows the same monorepo structure. Up to 7 packages, each with a clear role.
				</p>
				<div class="space-y-2">
					{#each layers as layer, i}
						<div
							class="flex items-center gap-4 rounded-r-lg border border-zinc-800 bg-zinc-900 px-5 py-3.5"
							style="border-left: 3px solid {layer.color}"
						>
							<span class="font-mono text-xs font-bold" style="color: {layer.color}">{i + 1}</span>
							<span class="min-w-[120px] font-mono text-sm font-semibold text-zinc-200">{layer.name}</span>
							<span class="text-xs text-zinc-500">{layer.desc}</span>
						</div>
					{/each}
				</div>
			{:else}
				<h2 class="font-mono text-2xl font-bold text-zinc-100 mb-4">Security Invariants</h2>
				<p class="text-base text-zinc-400 leading-relaxed mb-10">
					Non-negotiable rules that apply across every project. No exceptions.
				</p>
				<div class="grid gap-4 sm:grid-cols-2">
					{#each securityItems as item}
						<div class="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
							<h4 class="font-mono text-sm font-semibold text-zinc-200 mb-2">{item.title}</h4>
							<p class="text-xs text-zinc-500 leading-relaxed">{item.desc}</p>
						</div>
					{/each}
				</div>
			{/if}
		</div>
	</PathModal>
{/if}
