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
		Shell: '#34d399'
	};

	interface TimelineStep {
		time: string;
		title: string;
		description: string;
		plugins: string[];
		color: string;
		detail?: string;
		ticket?: { subject: string; scopes: string[]; expires: string };
		blocked?: string;
	}

	const timeline: TimelineStep[] = [
		{
			time: 'Step 1',
			title: 'Portlama tunnel is already running',
			description:
				'Your home server runs Portlama with the Shell plugin registered. The tunnel is persistent — it reconnects automatically. No port forwarding, no dynamic DNS, no firewall rules.',
			plugins: ['Portlama'],
			color: '#22d3ee',
			detail:
				'Portlama maintains a persistent outbound connection to its relay. Because the connection is outbound, no inbound ports need to be open. The tunnel survives network changes and reconnects automatically.'
		},
		{
			time: 'Step 2',
			title: 'You request a Shell ticket',
			description:
				'From a coffee shop, you authenticate with Portlama and request a Shell session ticket. The ticket is scoped to shell:session and expires in 8 hours.',
			plugins: ['Portlama'],
			color: '#22d3ee',
			ticket: {
				subject: 'onur-laptop',
				scopes: ['shell:session'],
				expires: '2026-04-01T22:00:00Z'
			}
		},
		{
			time: 'Step 3',
			title: 'Shell creates a tmux session',
			description:
				'Shell receives your ticket, validates it with Portlama, and creates a new tmux session on your home server. The session is named after the ticket subject for traceability.',
			plugins: ['Shell', 'Portlama'],
			color: '#34d399',
			detail:
				'Shell uses tmux as the session backend. This means you get persistent sessions — if your laptop disconnects, the session keeps running. Reconnect and pick up where you left off.'
		},
		{
			time: 'Step 4',
			title: 'You work through the tunnel',
			description:
				'Your terminal is relayed through the Portlama tunnel. You edit files, run builds, check logs — exactly as if you were sitting at the server. Latency is minimal because the tunnel is direct.',
			plugins: ['Shell'],
			color: '#34d399',
			detail:
				'Shell relays the terminal over WebSocket through the Portlama tunnel. The tmux session means you can split panes, detach, and reattach. Everything works as expected.'
		},
		{
			time: 'Step 5',
			title: 'Every keystroke is recorded',
			description:
				'Shell records the entire session. When you disconnect, the recording is saved. You can replay it later for debugging, auditing, or sharing with your team.',
			plugins: ['Shell'],
			color: '#34d399',
			detail:
				'Session recordings are stored locally on the server. They capture both input and output, including timing, so replays are realistic. No keystrokes are sent to any external service.'
		},
		{
			time: 'Step 6',
			title: 'Ticket expires, session ends',
			description:
				'After 8 hours, the ticket expires. Shell terminates the tmux session and saves the recording. No lingering access. Tomorrow you request a new ticket.',
			plugins: ['Shell', 'Portlama'],
			color: '#22d3ee',
			blocked: 'After expiry, the same ticket cannot be reused. A new ticket must be issued for a new session.'
		}
	];

	const advantages = [
		{ label: 'No SSH keys to manage', detail: 'Portlama handles authentication via tickets' },
		{ label: 'No ports to open', detail: 'Tunnel is outbound-only from your server' },
		{ label: 'Sessions survive disconnects', detail: 'tmux keeps your work running' },
		{ label: 'Full session recording', detail: 'Every command captured for replay' },
		{ label: 'Time-bound access', detail: 'Tickets expire automatically' },
		{ label: 'No third-party relay', detail: 'Your Portlama instance, your infrastructure' }
	];
</script>

<svelte:head>
	<title>Remote Access Without SSH — Lamalibre Use Case</title>
	<link rel="canonical" href="https://lamalibre.com/use-case/remote-access" />
	<meta
		name="description"
		content="Access your home server from anywhere without SSH. Portlama tunnels + Shell's tmux relay give you secure, recorded terminal sessions with ticket-scoped access."
	/>
	<meta property="og:title" content="Remote Access Without SSH — Lamalibre Use Case" />
	<meta
		property="og:description"
		content="No SSH, no port forwarding — just Portlama tunnels and Shell's tmux relay. Secure, recorded terminal sessions from anywhere."
	/>
	<meta property="og:type" content="article" />
	<meta property="og:url" content="https://lamalibre.com/use-case/remote-access" />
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
						style="color: #34d399; background: #34d39915"
					>Shell</span>
					<span
						class="rounded-md px-2 py-0.5 font-mono text-[10px] font-medium"
						style="color: #22d3ee; background: #22d3ee15"
					>Portlama</span>
				</div>
				<h1 class="font-mono text-3xl font-semibold text-zinc-100 tracking-tight sm:text-4xl">
					Remote Access Without SSH
				</h1>
			</RevealOnScroll>

			<RevealOnScroll delay={120}>
				<p class="mt-4 max-w-2xl text-lg text-zinc-400 leading-relaxed">
					Access your home server from a coffee shop. No SSH, no port forwarding, no dynamic DNS.
					Portlama tunnels carry Shell's tmux sessions — every keystroke recorded, every session
					time-bound.
				</p>
			</RevealOnScroll>

			<!-- Architecture diagram -->
			<RevealOnScroll delay={240}>
				<div class="mt-12 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 sm:p-8">
					<div class="flex justify-center">
						<svg viewBox="0 0 640 280" class="w-full max-w-xl" style="height: auto;">
							<!-- Coffee shop (laptop) -->
							<rect x="20" y="100" width="160" height="80" rx="10" fill="#18181b" stroke="#34d399" stroke-width="1.5"/>
							<text x="100" y="128" text-anchor="middle" fill="#34d399" font-family="'JetBrains Mono', monospace" font-size="12" font-weight="500">Your Laptop</text>
							<text x="100" y="148" text-anchor="middle" fill="#71717a" font-family="'Inter', sans-serif" font-size="9">Coffee shop / anywhere</text>
							<text x="100" y="166" text-anchor="middle" fill="#3f3f46" font-family="'Inter', sans-serif" font-size="9">Shell CLI + ticket</text>

							<!-- Portlama relay -->
							<rect x="240" y="80" width="160" height="120" rx="12" fill="#18181b" stroke="#22d3ee" stroke-width="1.5"/>
							<text x="320" y="110" text-anchor="middle" fill="#22d3ee" font-family="'JetBrains Mono', monospace" font-size="13" font-weight="600">Portlama</text>
							<text x="320" y="130" text-anchor="middle" fill="#71717a" font-family="'Inter', sans-serif" font-size="9">Tunnel relay</text>
							<text x="320" y="148" text-anchor="middle" fill="#71717a" font-family="'Inter', sans-serif" font-size="9">Ticket validation</text>
							<text x="320" y="166" text-anchor="middle" fill="#71717a" font-family="'Inter', sans-serif" font-size="9">mTLS termination</text>
							<text x="320" y="186" text-anchor="middle" fill="#3f3f46" font-family="'Inter', sans-serif" font-size="9">DigitalOcean / VPS</text>

							<!-- Home server -->
							<rect x="460" y="100" width="160" height="80" rx="10" fill="#18181b" stroke="#34d399" stroke-width="1.5"/>
							<text x="540" y="128" text-anchor="middle" fill="#34d399" font-family="'JetBrains Mono', monospace" font-size="12" font-weight="500">Home Server</text>
							<text x="540" y="148" text-anchor="middle" fill="#71717a" font-family="'Inter', sans-serif" font-size="9">Shell plugin + tmux</text>
							<text x="540" y="166" text-anchor="middle" fill="#3f3f46" font-family="'Inter', sans-serif" font-size="9">No inbound ports open</text>

							<!-- Connections -->
							<line x1="180" y1="140" x2="240" y2="140" stroke="#34d399" stroke-width="1.5" stroke-dasharray="6"/>
							<line x1="400" y1="140" x2="460" y2="140" stroke="#34d399" stroke-width="1.5" stroke-dasharray="6"/>

							<!-- Arrow tips -->
							<polygon points="237,136 237,144 245,140" fill="#34d399" opacity="0.7"/>
							<polygon points="463,136 463,144 455,140" fill="#34d399" opacity="0.7"/>

							<!-- Labels on connections -->
							<text x="210" y="130" text-anchor="middle" fill="#34d399" font-family="'JetBrains Mono', monospace" font-size="8" opacity="0.7">WebSocket</text>
							<text x="430" y="130" text-anchor="middle" fill="#34d399" font-family="'JetBrains Mono', monospace" font-size="8" opacity="0.7">tunnel</text>

							<!-- Session recording indicator -->
							<circle cx="580" y="210" r="4" fill="#f472b6" opacity="0.6"/>
							<text x="590" y="214" fill="#f472b6" font-family="'JetBrains Mono', monospace" font-size="8" opacity="0.7">recording</text>

							<!-- Legend -->
							<rect x="20" y="255" width="10" height="4" rx="2" fill="#34d399"/>
							<text x="36" y="259" fill="#71717a" font-family="'Inter', sans-serif" font-size="9">Shell session</text>
							<rect x="140" y="255" width="10" height="4" rx="2" fill="#22d3ee"/>
							<text x="156" y="259" fill="#71717a" font-family="'Inter', sans-serif" font-size="9">Portlama tunnel</text>
							<rect x="280" y="255" width="10" height="4" rx="2" fill="#f472b6"/>
							<text x="296" y="259" fill="#71717a" font-family="'Inter', sans-serif" font-size="9">session recording</text>
						</svg>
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
									{#if step.blocked}
										<span class="rounded-md bg-red-500/10 px-2 py-0.5 font-mono text-[10px] text-red-400">blocked</span>
									{/if}
								</div>
							</button>
						</div>
					</RevealOnScroll>
				{/each}
			</div>

			<!-- Advantages grid -->
			<RevealOnScroll delay={200}>
				<div class="mt-8">
					<h2 class="font-mono text-lg font-semibold text-zinc-100 mb-6">Why not just SSH?</h2>
					<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
						{#each advantages as adv}
							<div class="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
								<h3 class="font-mono text-sm font-medium text-emerald-400">{adv.label}</h3>
								<p class="mt-1 text-xs text-zinc-500">{adv.detail}</p>
							</div>
						{/each}
					</div>
				</div>
			</RevealOnScroll>

			<!-- Back to use cases -->
			<RevealOnScroll delay={300}>
				<div class="mt-16 text-center">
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

				{#if step.blocked}
					<div class="mt-6 rounded-xl border border-red-500/20 bg-red-500/5 p-4">
						<div class="flex items-start gap-3">
							<svg viewBox="0 0 24 24" class="h-5 w-5 shrink-0 mt-0.5" fill="none" stroke="#fb7185" stroke-width="2">
								<circle cx="12" cy="12" r="10"/><line x1="8" y1="8" x2="16" y2="16"/>
							</svg>
							<p class="text-sm text-red-300/80">{step.blocked}</p>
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
