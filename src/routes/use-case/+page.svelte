<script lang="ts">
	import ParticleCanvas from '$lib/components/ParticleCanvas.svelte';
	import Nav from '$lib/components/Nav.svelte';
	import RevealOnScroll from '$lib/components/RevealOnScroll.svelte';
	import Footer from '$lib/components/Footer.svelte';

	const pluginColorMap: Record<string, string> = {
		Portlama: '#22d3ee',
		Sync: '#a78bfa',
		Herd: '#fbbf24',
		Caravana: '#fb923c',
		Shell: '#34d399',
		Gate: '#f472b6'
	};

	interface UseCase {
		slug: string;
		title: string;
		subtitle: string;
		description: string;
		plugins: string[];
		accentColor: string;
		icon: string;
	}

	const useCases: UseCase[] = [
		{
			slug: 'a-day-at-code-lama',
			title: 'A Day at Code Lama',
			subtitle: 'Full Ecosystem',
			description:
				'Two developers, one team member, three devices. File sync, overnight AI builds, GPU pooling, and session recording — all orchestrated through ticket-scoped sessions.',
			plugins: ['Sync', 'Herd', 'Caravana', 'Shell', 'Portlama'],
			accentColor: '#22d3ee',
			icon: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5'
		},
		{
			slug: 'remote-access',
			title: 'Remote Access Without SSH',
			subtitle: 'Shell + Portlama',
			description:
				'Access your home server from anywhere. No SSH, no port forwarding — just Portlama tunnels and Shell\'s tmux relay. Every keystroke is recorded.',
			plugins: ['Shell', 'Portlama'],
			accentColor: '#34d399',
			icon: 'M4 17l6-6-6-6M12 19h8'
		},
		{
			slug: 'gpu-pooling',
			title: 'Pool Your Team\'s GPUs',
			subtitle: 'Herd + Portlama',
			description:
				'Three machines, five models, one inference pool. Herd discovers every Ollama and LM Studio instance on your network and routes requests to the best available GPU.',
			plugins: ['Herd', 'Portlama'],
			accentColor: '#fbbf24',
			icon: 'M9 3v2m6-2v2M9 19v2m6-2v2M3 9h2m14 0h2M3 15h2m14 0h2M7 11a2 2 0 012-2h6a2 2 0 012 2v2a2 2 0 01-2 2H9a2 2 0 01-2-2v-2z'
		},
		{
			slug: 'file-sync',
			title: 'Sync Files Across Devices',
			subtitle: 'Sync + Portlama',
			description:
				'Bidirectional file sync with scoped permissions. Each device gets exactly the access its ticket allows — read-only for some, full write for others. Archive and restore like iCloud.',
			plugins: ['Sync', 'Portlama'],
			accentColor: '#a78bfa',
			icon: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15'
		},
		{
			slug: 'from-zero-to-shipping',
			title: 'From Zero to Shipping',
			subtitle: 'Full Setup · Animated',
			description:
				'Watch a 4-person AI startup set up their entire infrastructure from scratch. Domain registration to overnight AI builds, GPU pooling, training on H100s, and three isolated workstreams — on a $31/month homelab.',
			plugins: ['Portlama', 'Sync', 'Herd', 'Caravana', 'Shell'],
			accentColor: '#e879f9',
			icon: 'M13 10V3L4 14h7v7l9-11h-7z'
		}
	];
</script>

<svelte:head>
	<title>Use Cases — Lamalibre</title>
	<link rel="canonical" href="https://lamalibre.com/use-case" />
	<meta
		name="description"
		content="See how Lamalibre plugins work together in real scenarios: file sync, GPU pooling, remote access, and autonomous development — all self-hosted, all ticket-scoped."
	/>
	<meta property="og:title" content="Use Cases — Lamalibre" />
	<meta
		property="og:description"
		content="Real-world scenarios showing how Lamalibre plugins orchestrate self-hosted infrastructure through ticket-scoped sessions."
	/>
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://lamalibre.com/use-case" />
	<meta property="og:image" content="https://lamalibre.com/og-image.png" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<ParticleCanvas />
<Nav />

<main class="relative z-10 pt-24 sm:pt-32">
	<section class="px-6 pb-28">
		<div class="mx-auto max-w-5xl">
			<!-- Hero -->
			<RevealOnScroll>
				<div class="text-center">
					<span
						class="inline-block rounded-md bg-cyan-400/10 border border-cyan-400/20 px-3 py-1 font-mono text-[11px] font-medium text-cyan-400 uppercase tracking-wider mb-6"
						>Use Cases</span
					>
					<h1
						class="font-mono text-3xl font-semibold text-zinc-100 tracking-tight sm:text-5xl"
					>
						See it in action
					</h1>
					<p class="mt-4 mx-auto max-w-2xl text-lg text-zinc-400 leading-relaxed">
						Each scenario shows how Lamalibre plugins work together through Portlama's
						ticket system. Every connection is authorized, every session is scoped.
					</p>
					<p class="mt-3 mx-auto max-w-2xl text-xs text-zinc-600 leading-relaxed">
						Terminal commands shown are illustrative. All actions can be performed from the desktop app or CLI.
						See the <a href="https://lamalibre.github.io/portlama/" target="_blank" rel="noopener noreferrer" class="text-zinc-500 hover:text-zinc-300 underline underline-offset-2 transition-colors">documentation</a> for full command reference.
					</p>
				</div>
			</RevealOnScroll>

			<!-- Use case cards grid -->
			<div class="mt-16 grid gap-6 sm:grid-cols-2">
				{#each useCases as useCase, i}
					<RevealOnScroll delay={i * 100}>
						<a
							href="/use-case/{useCase.slug}"
							class="group flex flex-col rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 sm:p-8 transition-all hover:border-zinc-700 hover:bg-zinc-900 h-full"
						>
							<!-- Icon + subtitle -->
							<div class="flex items-start justify-between gap-4">
								<div
									class="flex h-10 w-10 items-center justify-center rounded-lg"
									style="background: {useCase.accentColor}10; border: 1px solid {useCase.accentColor}25"
								>
									<svg
										viewBox="0 0 24 24"
										class="h-5 w-5"
										fill="none"
										stroke={useCase.accentColor}
										stroke-width="1.5"
										stroke-linecap="round"
										stroke-linejoin="round"
									>
										<path d={useCase.icon} />
									</svg>
								</div>
								<svg
									viewBox="0 0 24 24"
									class="h-5 w-5 shrink-0 text-zinc-700 group-hover:text-zinc-400 transition-colors"
									fill="none"
									stroke="currentColor"
									stroke-width="2"
								>
									<path d="M5 12h14M12 5l7 7-7 7" />
								</svg>
							</div>

							<!-- Subtitle tag -->
							<span
								class="mt-4 inline-block self-start rounded-md px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider"
								style="color: {useCase.accentColor}; background: {useCase.accentColor}10"
								>{useCase.subtitle}</span
							>

							<!-- Title -->
							<h2
								class="mt-3 font-mono text-lg font-semibold text-zinc-100 tracking-tight group-hover:text-cyan-400 transition-colors sm:text-xl"
							>
								{useCase.title}
							</h2>

							<!-- Description -->
							<p class="mt-2 text-sm text-zinc-500 leading-relaxed flex-1">
								{useCase.description}
							</p>

							<!-- Plugin badges -->
							<div class="mt-4 flex flex-wrap gap-1.5">
								{#each useCase.plugins as plugin}
									<span
										class="rounded-md px-2 py-0.5 font-mono text-[10px] font-medium"
										style="color: {pluginColorMap[plugin] ?? '#a1a1aa'}; background: {pluginColorMap[plugin] ?? '#a1a1aa'}15"
										>{plugin}</span
									>
								{/each}
							</div>
						</a>
					</RevealOnScroll>
				{/each}
			</div>

			<!-- Bottom note -->
			<RevealOnScroll delay={500}>
				<p class="mt-12 text-center text-sm text-zinc-600">
					Every arrow in these scenarios is a Portlama ticket — time-bound, scope-limited, automatically expired.
				</p>
			</RevealOnScroll>
		</div>
	</section>
</main>

<Footer />
