<script lang="ts">
	import ParticleCanvas from '$lib/components/ParticleCanvas.svelte';
	import Nav from '$lib/components/Nav.svelte';
	import RevealOnScroll from '$lib/components/RevealOnScroll.svelte';
	import PathModal from '$lib/components/PathModal.svelte';
	import Footer from '$lib/components/Footer.svelte';

	let showModal = $state(false);
	let activeStep = $state<number | null>(null);

	const pluginColorMap: Record<string, string> = {
		Portlama: '#22d3ee',
		Herd: '#fbbf24'
	};

	interface TimelineStep {
		time: string;
		title: string;
		description: string;
		plugins: string[];
		color: string;
		detail?: string;
		ticket?: { subject: string; scopes: string[]; expires: string };
	}

	const timeline: TimelineStep[] = [
		{
			time: 'Step 1',
			title: 'Machines announce their models',
			description:
				'Each machine running Ollama or LM Studio registers with the Herd hub through Portlama. Herd discovers available models, VRAM capacity, and current load — zero configuration required.',
			plugins: ['Herd', 'Portlama'],
			color: '#fbbf24',
			detail:
				'Herd agents send periodic heartbeats to the hub with their model inventory and resource status. Discovery is automatic — install the agent, point it at Portlama, and models appear in the pool within seconds.'
		},
		{
			time: 'Step 2',
			title: 'The pool forms',
			description:
				'Onur\'s desktop has an RTX 4090 running Llama 3 70B. Ibrahim\'s desktop has an RTX 3080 running CodeLlama 34B and Mistral 7B. The Mac mini runs smaller models for fast responses. Herd sees all five model instances.',
			plugins: ['Herd'],
			color: '#fbbf24',
			detail:
				'The Herd hub maintains an in-memory registry of all agents and their models. The registry is periodically persisted to disk but the source of truth is the live heartbeat stream. Models can come and go as machines sleep or wake.'
		},
		{
			time: 'Step 3',
			title: 'A client requests inference',
			description:
				'You send a prompt from your laptop. Herd checks your ticket for herd:inference scope, then routes the request to the best available model. If the 4090 is busy, it falls back to the 3080.',
			plugins: ['Herd', 'Portlama'],
			color: '#22d3ee',
			ticket: {
				subject: 'onur-laptop',
				scopes: ['herd:inference'],
				expires: '2026-04-02T00:00:00Z'
			}
		},
		{
			time: 'Step 4',
			title: 'Inference runs on the GPU',
			description:
				'The request is proxied to the selected Ollama instance. Herd streams the response back token by token. Your laptop has no GPU — it doesn\'t need one. The pool is your GPU.',
			plugins: ['Herd'],
			color: '#fbbf24',
			detail:
				'Herd proxies the OpenAI-compatible API. Your tools (Continue, Cursor, any OpenAI client) point at the Herd endpoint instead of a cloud API. The request payload is never logged or persisted — Herd is a proxy, not a store.'
		},
		{
			time: 'Step 5',
			title: 'Caravana uses the pool overnight',
			description:
				'At night, Caravana provisions a VM and gets a ticket with herd:inference scope. It sends hundreds of prompts through the pool as it builds features. Both GPUs work in parallel.',
			plugins: ['Herd', 'Portlama'],
			color: '#fb923c',
			detail:
				'When multiple requests arrive simultaneously, Herd distributes them across available agents based on current load and model compatibility. A queue ensures no request is dropped even if all GPUs are busy.'
		},
		{
			time: 'Step 6',
			title: 'Machines sleep, pool shrinks',
			description:
				'Ibrahim shuts down his desktop for the night. Herd detects the missed heartbeat and removes his models from the pool. Remaining requests route to the other machines. No errors, no configuration changes.',
			plugins: ['Herd'],
			color: '#fbbf24',
			detail:
				'Herd uses heartbeat timeouts to detect offline agents. When an agent goes offline, its models are removed from the routing table. When it comes back online, models reappear automatically. The pool is elastic by design.'
		}
	];

	interface PoolMachine {
		name: string;
		gpu: string;
		models: string[];
		color: string;
	}

	const machines: PoolMachine[] = [
		{ name: 'Onur\'s Desktop', gpu: 'RTX 4090 · 24GB', models: ['Llama 3 70B', 'Qwen 2.5 72B'], color: '#fbbf24' },
		{ name: 'Ibrahim\'s Desktop', gpu: 'RTX 3080 · 10GB', models: ['CodeLlama 34B', 'Mistral 7B'], color: '#f472b6' },
		{ name: 'Mac mini', gpu: 'M2 Pro · 16GB', models: ['Llama 3 8B', 'Phi-3 mini'], color: '#a78bfa' }
	];
</script>

<svelte:head>
	<title>Pool Your Team's GPUs — Lamalibre Use Case</title>
	<link rel="canonical" href="https://lamalibre.com/use-case/gpu-pooling" />
	<meta
		name="description"
		content="Pool GPUs across your team's machines with Herd. Zero-config discovery for Ollama and LM Studio instances. Route inference through the best available GPU."
	/>
	<meta property="og:title" content="Pool Your Team's GPUs — Lamalibre Use Case" />
	<meta
		property="og:description"
		content="Three machines, five models, one inference pool. Herd discovers every Ollama instance and routes requests to the best available GPU."
	/>
	<meta property="og:type" content="article" />
	<meta property="og:url" content="https://lamalibre.com/use-case/gpu-pooling" />
	<meta property="og:image" content="https://lamalibre.com/og-image.png" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<ParticleCanvas />
<Nav />

<main class="relative z-10 pt-16">
	<section class="relative px-6 py-28">
		<div class="mx-auto max-w-5xl">
			<!-- Back link -->
			<RevealOnScroll>
				<a
					href="/use-case"
					class="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-300 transition-colors mb-8"
				>
					<svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2">
						<path d="M19 12H5M12 19l-7-7 7-7" />
					</svg>
					All Use Cases
				</a>
			</RevealOnScroll>

			<!-- Hero -->
			<RevealOnScroll>
				<div class="flex flex-wrap items-center gap-3 mb-4">
					<span
						class="rounded-md px-2 py-0.5 font-mono text-[10px] font-medium"
						style="color: #fbbf24; background: #fbbf2415"
					>Herd</span>
					<span
						class="rounded-md px-2 py-0.5 font-mono text-[10px] font-medium"
						style="color: #22d3ee; background: #22d3ee15"
					>Portlama</span>
				</div>
				<h1 class="font-mono text-3xl font-semibold text-zinc-100 tracking-tight sm:text-4xl">
					Pool Your Team's GPUs
				</h1>
			</RevealOnScroll>

			<RevealOnScroll delay={120}>
				<p class="mt-4 max-w-2xl text-lg text-zinc-400 leading-relaxed">
					Three machines, five models, one inference pool. Herd discovers every Ollama and LM Studio
					instance on your network and routes requests to the best available GPU. No cloud APIs,
					no egress costs.
				</p>
			</RevealOnScroll>

			<!-- Pool visualization -->
			<RevealOnScroll delay={240}>
				<div class="mt-12 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 sm:p-8">
					<h3 class="font-mono text-xs font-medium text-zinc-400 uppercase tracking-wider mb-6">The Pool</h3>
					<div class="grid gap-4 sm:grid-cols-3">
						{#each machines as machine}
							<div
								class="rounded-xl border bg-zinc-950 p-4"
								style="border-color: {machine.color}30"
							>
								<h4 class="font-mono text-sm font-medium" style="color: {machine.color}">{machine.name}</h4>
								<p class="mt-1 text-xs text-zinc-500">{machine.gpu}</p>
								<div class="mt-3 space-y-1">
									{#each machine.models as model}
										<div class="flex items-center gap-2">
											<div class="h-1.5 w-1.5 rounded-full" style="background: {machine.color}"></div>
											<span class="font-mono text-[11px] text-zinc-400">{model}</span>
										</div>
									{/each}
								</div>
							</div>
						{/each}
					</div>

					<!-- Hub -->
					<div class="mt-6 flex justify-center">
						<div class="rounded-xl border border-amber-400/20 bg-amber-400/5 px-6 py-3 text-center">
							<span class="font-mono text-xs font-medium text-amber-400">Herd Hub</span>
							<span class="mx-3 text-zinc-600">·</span>
							<span class="text-xs text-zinc-500">5 models across 3 machines</span>
							<span class="mx-3 text-zinc-600">·</span>
							<span class="text-xs text-zinc-500">OpenAI-compatible API</span>
						</div>
					</div>
				</div>
			</RevealOnScroll>

			<!-- Timeline -->
			<div class="mt-16 relative">
				<div class="absolute left-[19px] top-0 bottom-0 w-px bg-zinc-800 sm:left-[23px]"></div>

				{#each timeline as step, i}
					<RevealOnScroll delay={i * 100}>
						<div class="relative pl-12 pb-10 sm:pl-14">
							<div
								class="absolute left-2.5 top-1 h-4 w-4 rounded-full border-2 sm:left-3.5 sm:h-4.5 sm:w-4.5"
								style="border-color: {step.color}; background: {activeStep === i ? step.color : '#09090b'}"
							></div>

							<span class="font-mono text-xs font-medium" style="color: {step.color}">{step.time}</span>

							<button
								class="mt-2 w-full text-left rounded-xl border border-zinc-800 bg-zinc-900/50 p-5 transition-all hover:border-zinc-700 hover:bg-zinc-900 cursor-pointer"
								onclick={() => { activeStep = i; showModal = true; }}
							>
								<h3 class="font-mono text-sm font-semibold text-zinc-100">{step.title}</h3>
								<p class="mt-2 text-xs text-zinc-500 leading-relaxed line-clamp-2">{step.description}</p>
								<div class="mt-3 flex flex-wrap gap-1.5">
									{#each step.plugins as plugin}
										<span
											class="rounded-md px-2 py-0.5 font-mono text-[10px] font-medium"
											style="color: {pluginColorMap[plugin] ?? '#a1a1aa'}; background: {pluginColorMap[plugin] ?? '#a1a1aa'}15"
										>{plugin}</span>
									{/each}
									{#if step.ticket}
										<span class="rounded-md bg-zinc-800 px-2 py-0.5 font-mono text-[10px] text-zinc-500">ticket &rarr;</span>
									{/if}
								</div>
							</button>
						</div>
					</RevealOnScroll>
				{/each}
			</div>

			<!-- Back to use cases -->
			<RevealOnScroll delay={300}>
				<div class="mt-8 text-center">
					<a
						href="/use-case"
						class="rounded-lg border border-zinc-700 px-6 py-2.5 font-mono text-sm font-medium text-zinc-400 hover:text-zinc-200 hover:border-zinc-500 transition-colors"
					>
						&larr; All Use Cases
					</a>
				</div>
			</RevealOnScroll>
		</div>
	</section>
</main>

<Footer />

<!-- Detail Modal -->
{#if showModal}
	<PathModal onclose={() => { showModal = false; activeStep = null; }}>
		<div class="mx-auto max-w-3xl px-6 py-20 sm:py-28">
			{#if activeStep !== null}
				{@const step = timeline[activeStep]}
				<span class="font-mono text-xs font-medium" style="color: {step.color}">{step.time}</span>
				<h2 class="mt-2 font-mono text-2xl font-semibold text-zinc-100 sm:text-3xl">{step.title}</h2>
				<p class="mt-4 text-base text-zinc-400 leading-relaxed">{step.description}</p>

				<div class="mt-6 flex flex-wrap gap-2">
					{#each step.plugins as plugin}
						<span
							class="rounded-lg px-3 py-1 font-mono text-xs font-medium"
							style="color: {pluginColorMap[plugin] ?? '#a1a1aa'}; background: {pluginColorMap[plugin] ?? '#a1a1aa'}15; border: 1px solid {pluginColorMap[plugin] ?? '#a1a1aa'}30"
						>{plugin}</span>
					{/each}
				</div>

				{#if step.detail}
					<div class="mt-8 rounded-xl border border-zinc-800 bg-zinc-950 p-5">
						<h3 class="font-mono text-xs font-medium text-zinc-400 uppercase tracking-wider mb-3">How it works</h3>
						<p class="text-sm text-zinc-400 leading-relaxed">{step.detail}</p>
					</div>
				{/if}

				{#if step.ticket}
					<div class="mt-8">
						<h3 class="font-mono text-xs font-medium text-zinc-400 uppercase tracking-wider mb-3">Ticket Payload</h3>
						<div class="rounded-xl border border-zinc-800 bg-zinc-950 p-5 font-mono text-xs leading-relaxed overflow-x-auto">
							<div class="text-zinc-600">{'{'}</div>
							<div class="pl-4">
								<span class="text-cyan-400">"subject"</span><span class="text-zinc-600">: </span><span class="text-emerald-400">"{step.ticket.subject}"</span><span class="text-zinc-600">,</span>
							</div>
							<div class="pl-4">
								<span class="text-cyan-400">"scopes"</span><span class="text-zinc-600">: [</span>
							</div>
							{#each step.ticket.scopes as scope, si}
								<div class="pl-8">
									<span class="text-amber-400">"{scope}"</span>{#if si < step.ticket.scopes.length - 1}<span class="text-zinc-600">,</span>{/if}
								</div>
							{/each}
							<div class="pl-4"><span class="text-zinc-600">],</span></div>
							<div class="pl-4">
								<span class="text-cyan-400">"expires"</span><span class="text-zinc-600">: </span><span class="text-emerald-400">"{step.ticket.expires}"</span>
							</div>
							<div class="text-zinc-600">{'}'}</div>
						</div>
					</div>
				{/if}

				<!-- Nav between steps -->
				<div class="mt-10 flex items-center justify-between">
					{#if activeStep > 0}
						<button
							class="rounded-lg border border-zinc-700 px-4 py-2 font-mono text-xs text-zinc-400 hover:text-zinc-200 hover:border-zinc-500 transition-colors cursor-pointer"
							onclick={() => activeStep = (activeStep ?? 1) - 1}
						>&larr; {timeline[(activeStep ?? 1) - 1]?.time}</button>
					{:else}
						<div></div>
					{/if}
					{#if activeStep < timeline.length - 1}
						<button
							class="rounded-lg border border-zinc-700 px-4 py-2 font-mono text-xs text-zinc-400 hover:text-zinc-200 hover:border-zinc-500 transition-colors cursor-pointer"
							onclick={() => activeStep = (activeStep ?? 0) + 1}
						>{timeline[(activeStep ?? 0) + 1]?.time} &rarr;</button>
					{/if}
				</div>
			{/if}
		</div>
	</PathModal>
{/if}
