<script lang="ts">
	import RevealOnScroll from './RevealOnScroll.svelte';
	import PathModal from './PathModal.svelte';

	let showModal = $state(false);
	let activeStep = $state<number | null>(null);

	const scopeTable = [
		{ agent: 'Client A — Onur, desktop', org: 'read/write', personal: '' },
		{ agent: 'Client B — Ozgul, laptop', org: 'read-only', personal: '' },
		{ agent: 'Client C — Ibrahim, desktop', org: 'read/write', personal: 'read/write' },
		{ agent: 'Caravana VM', org: 'read-only', personal: '' }
	];

	interface TimelineStep {
		time: string;
		title: string;
		description: string;
		plugins: string[];
		color: string;
		ticket?: { subject: string; scopes: string[]; target?: string; expires: string };
		blocked?: string;
	}

	const timeline: TimelineStep[] = [
		{
			time: '4:00 PM',
			title: 'Onur pushes code',
			description:
				'Onur finishes a refactor on his desktop. Client A\'s Sync agent pushes to /org/app/ on the Mac. Ozgul receives a read-only copy on her laptop. Ibrahim\'s desktop gets the full read/write sync.',
			plugins: ['Sync', 'Portlama'],
			color: '#a78bfa',
			ticket: {
				subject: 'onur-desktop',
				scopes: ['sync:read /org/app/**', 'sync:write /org/app/**'],
				expires: '2026-04-02T00:00:00Z'
			}
		},
		{
			time: '5:00 PM',
			title: 'Ibrahim saves personal notes',
			description:
				'Ibrahim writes design notes on his desktop and syncs to /personal/ibrahim/. Only Client C has that scope. Onur and Ozgul never see it. Same Mac, same Sync server — tickets enforce the boundary.',
			plugins: ['Sync'],
			color: '#f472b6',
			ticket: {
				subject: 'ibrahim-desktop',
				scopes: ['sync:read /org/app/**', 'sync:write /org/app/**', 'sync:read /personal/ibrahim/**', 'sync:write /personal/ibrahim/**'],
				expires: '2026-04-02T00:00:00Z'
			},
			blocked: 'Client A (Onur) and Client B (Ozgul) cannot see /personal/ibrahim/ — not in their tickets'
		},
		{
			time: '6:00 PM',
			title: 'Onur adds a feature to the backlog',
			description:
				'Onur closes his laptop. Caravana is watching the backlog. It picks up the feature request and requests a compound ticket from Portlama.',
			plugins: ['Caravana', 'Portlama'],
			color: '#fb923c',
			ticket: {
				subject: 'caravana-agent',
				scopes: ['sync:read /org/app/**', 'herd:inference', 'shell:session'],
				target: 'feature-dark-mode-42',
				expires: '2026-04-02T06:00:00Z'
			}
		},
		{
			time: '6:02 PM',
			title: 'VM provisioned, codebase pulled',
			description:
				'Caravana provisions a Multipass VM and presents its ticket to the Sync server. Scope check passes: sync:read on /org/app/. The latest code flows to the VM. Caravana cannot read /personal/ibrahim/ — not in the ticket.',
			plugins: ['Caravana', 'Sync'],
			color: '#fb923c',
			blocked: 'Caravana cannot access /personal/ibrahim/ — ticket only covers /org/app/**'
		},
		{
			time: '6:05 PM',
			title: 'Herd pools the team\'s GPUs',
			description:
				'Onur\'s desktop and Ibrahim\'s desktop both run Ollama. Herd discovers them and pools the models. Caravana\'s ticket includes herd:inference — it routes prompts through the pool. The VM has no GPU of its own.',
			plugins: ['Herd', 'Caravana'],
			color: '#fbbf24'
		},
		{
			time: '6:10 PM',
			title: 'Claude Code starts the pipeline',
			description:
				'Shell records the full session. Claude Code uses Herd-pooled models for large-context analysis. Caravana orchestrates the 12-step pipeline, grading each step.',
			plugins: ['Caravana', 'Shell', 'Herd'],
			color: '#22d3ee'
		},
		{
			time: '5:50 AM',
			title: 'Branch pushed, tickets closed',
			description:
				'The feature branch is pushed to git. Caravana\'s compound ticket expires. The Herd inference session ends. The Shell recording is saved to the Sync server.',
			plugins: ['Caravana', 'Sync', 'Shell'],
			color: '#34d399'
		},
		{
			time: '7:00 AM',
			title: 'The team wakes up',
			description:
				'Onur opens his laptop. Ibrahim checks his phone. Ozgul sees the updated files in her read-only sync. A PR is waiting. All three clients already have the latest code — Sync pushed the new branch to every org-scoped agent overnight.',
			plugins: ['Sync'],
			color: '#34d399'
		}
	];

	const ticketFlows = [
		{ from: 'Client A', to: 'Sync Server', scope: 'sync:write /org/app/**', purpose: 'Onur pushes code' },
		{ from: 'Sync Server', to: 'Client B (Ozgul)', scope: 'sync:read /org/app/**', purpose: 'Ozgul receives read-only copy' },
		{ from: 'Sync Server', to: 'Client C (Ibrahim)', scope: 'sync:read /org/app/**', purpose: 'Ibrahim receives changes' },
		{ from: 'Client C', to: 'Sync Server', scope: 'sync:write /personal/ibrahim/**', purpose: 'Ibrahim\'s private notes' },
		{ from: 'Caravana', to: 'Sync Server', scope: 'sync:read /org/app/**', purpose: 'VM pulls codebase' },
		{ from: 'Caravana', to: 'Herd Hub', scope: 'herd:inference', purpose: 'VM uses pooled LLMs' },
		{ from: 'Caravana', to: 'Shell', scope: 'shell:session', purpose: 'Session recording' }
	];

	const pluginColorMap: Record<string, string> = {
		Portlama: '#22d3ee',
		Sync: '#a78bfa',
		Herd: '#fbbf24',
		Caravana: '#fb923c',
		Shell: '#34d399'
	};
</script>

<section id="use-case" class="relative px-6 py-28">
	<div class="mx-auto max-w-5xl">
		<RevealOnScroll>
			<h2 class="font-mono text-3xl font-semibold text-zinc-100 tracking-tight sm:text-4xl">
				A Day at Code Lama
			</h2>
		</RevealOnScroll>

		<RevealOnScroll delay={120}>
			<p class="mt-4 max-w-2xl text-lg text-zinc-400 leading-relaxed">
				Two developers, one team member, three devices, one self-hosted infrastructure. Files sync
				through tickets, AI builds features overnight. Every arrow is a ticket.
			</p>
		</RevealOnScroll>

		<!-- Architecture overview -->
		<RevealOnScroll delay={240}>
			<div class="mt-12 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 sm:p-8">
				<!-- Infrastructure diagram -->
				<div class="flex justify-center">
					<svg viewBox="0 0 720 420" class="w-full max-w-2xl" style="height: auto;">
						<!-- DO Droplet -->
						<rect x="220" y="10" width="280" height="80" rx="12" fill="#18181b" stroke="#22d3ee" stroke-width="1.5"/>
						<text x="360" y="38" text-anchor="middle" fill="#22d3ee" font-family="'JetBrains Mono', monospace" font-size="13" font-weight="600">Portlama</text>
						<text x="300" y="60" text-anchor="middle" fill="#71717a" font-family="'Inter', sans-serif" font-size="10">Sync Server</text>
						<text x="420" y="60" text-anchor="middle" fill="#71717a" font-family="'Inter', sans-serif" font-size="10">Caravana</text>
						<text x="360" y="78" text-anchor="middle" fill="#3f3f46" font-family="'Inter', sans-serif" font-size="9">DigitalOcean</text>

						<!-- Mac Storage -->
						<rect x="120" y="150" width="200" height="80" rx="10" fill="#18181b" stroke="#a78bfa" stroke-width="1.5"/>
						<text x="220" y="178" text-anchor="middle" fill="#a78bfa" font-family="'JetBrains Mono', monospace" font-size="12" font-weight="500">Mac Storage</text>
						<text x="220" y="196" text-anchor="middle" fill="#71717a" font-family="'Inter', sans-serif" font-size="9">/org/app/  ·  /personal/ibrahim/</text>
						<text x="220" y="216" text-anchor="middle" fill="#3f3f46" font-family="'Inter', sans-serif" font-size="9">Sync Agent · self-hosted S3</text>

						<!-- Caravana VM -->
						<rect x="400" y="150" width="200" height="80" rx="10" fill="#18181b" stroke="#fb923c" stroke-width="1.5"/>
						<text x="500" y="178" text-anchor="middle" fill="#fb923c" font-family="'JetBrains Mono', monospace" font-size="12" font-weight="500">Caravana VM</text>
						<text x="500" y="196" text-anchor="middle" fill="#71717a" font-family="'Inter', sans-serif" font-size="9">Claude Code + Herd + Shell</text>
						<text x="500" y="216" text-anchor="middle" fill="#3f3f46" font-family="'Inter', sans-serif" font-size="9">Multipass · overnight builds</text>

						<!-- Connections: Portlama → Mac, Portlama → VM -->
						<line x1="310" y1="90" x2="240" y2="150" stroke="#3f3f46" stroke-width="1" stroke-dasharray="4"/>
						<line x1="410" y1="90" x2="480" y2="150" stroke="#3f3f46" stroke-width="1" stroke-dasharray="4"/>

						<!-- Clients -->
						<rect x="30" y="310" width="150" height="65" rx="8" fill="#18181b" stroke="#34d399" stroke-width="1.5"/>
						<text x="105" y="335" text-anchor="middle" fill="#34d399" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="500">Client A</text>
						<text x="105" y="352" text-anchor="middle" fill="#71717a" font-family="'Inter', sans-serif" font-size="9">Onur · desktop</text>

						<rect x="220" y="310" width="150" height="65" rx="8" fill="#18181b" stroke="#38bdf8" stroke-width="1.5"/>
						<text x="295" y="335" text-anchor="middle" fill="#38bdf8" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="500">Client B</text>
						<text x="295" y="352" text-anchor="middle" fill="#71717a" font-family="'Inter', sans-serif" font-size="9">Ozgul · laptop</text>

						<rect x="410" y="310" width="150" height="65" rx="8" fill="#18181b" stroke="#f472b6" stroke-width="1.5"/>
						<text x="485" y="335" text-anchor="middle" fill="#f472b6" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="500">Client C</text>
						<text x="485" y="352" text-anchor="middle" fill="#71717a" font-family="'Inter', sans-serif" font-size="9">Ibrahim · desktop</text>
						<text x="485" y="364" text-anchor="middle" fill="#f472b6" font-family="'Inter', sans-serif" font-size="8" opacity="0.5">org + personal</text>

						<!-- Connections: Mac → Clients -->
						<line x1="170" y1="230" x2="105" y2="310" stroke="#a78bfa" stroke-width="1" opacity="0.3"/>
						<line x1="220" y1="230" x2="295" y2="310" stroke="#a78bfa" stroke-width="1" opacity="0.3"/>
						<line x1="270" y1="230" x2="485" y2="310" stroke="#a78bfa" stroke-width="1" opacity="0.3"/>

						<!-- Herd connections from clients to VM -->
						<line x1="105" y1="310" x2="450" y2="230" stroke="#fbbf24" stroke-width="1" opacity="0.15" stroke-dasharray="3"/>
						<line x1="485" y1="310" x2="550" y2="230" stroke="#fbbf24" stroke-width="1" opacity="0.15" stroke-dasharray="3"/>

						<!-- Herd label -->
						<text x="620" y="270" text-anchor="start" fill="#fbbf24" font-family="'JetBrains Mono', monospace" font-size="9" opacity="0.5">Herd</text>
						<text x="620" y="282" text-anchor="start" fill="#fbbf24" font-family="'JetBrains Mono', monospace" font-size="9" opacity="0.5">inference</text>

						<!-- Scope legend -->
						<rect x="30" y="400" width="10" height="4" rx="2" fill="#a78bfa"/>
						<text x="46" y="405" fill="#71717a" font-family="'Inter', sans-serif" font-size="9">org scope</text>
						<rect x="120" y="400" width="10" height="4" rx="2" fill="#f472b6"/>
						<text x="136" y="405" fill="#71717a" font-family="'Inter', sans-serif" font-size="9">personal scope</text>
						<rect x="230" y="400" width="10" height="4" rx="2" fill="#fbbf24"/>
						<text x="246" y="405" fill="#71717a" font-family="'Inter', sans-serif" font-size="9">inference</text>
						<rect x="310" y="400" width="10" height="4" rx="2" fill="#fb923c"/>
						<text x="326" y="405" fill="#71717a" font-family="'Inter', sans-serif" font-size="9">caravana pipeline</text>
					</svg>
				</div>

				<!-- Scope table -->
				<div class="mt-6 overflow-x-auto">
					<table class="w-full text-left text-xs">
						<thead>
							<tr class="border-b border-zinc-800">
								<th class="py-2 pr-4 font-mono font-medium text-zinc-400">Agent</th>
								<th class="py-2 px-4 font-mono font-medium text-center" style="color: #a78bfa">org scope</th>
								<th class="py-2 px-4 font-mono font-medium text-center" style="color: #f472b6">personal scope</th>
							</tr>
						</thead>
						<tbody>
							{#each scopeTable as row}
								<tr class="border-b border-zinc-800/50">
									<td class="py-2 pr-4 text-zinc-300 font-mono">{row.agent}</td>
									<td class="py-2 px-4 text-center font-mono text-zinc-400">{row.org}</td>
									<td class="py-2 px-4 text-center font-mono text-zinc-400">{row.personal}</td>
								</tr>
							{/each}
						</tbody>
					</table>
				</div>
			</div>
		</RevealOnScroll>

		<!-- Timeline -->
		<div class="mt-16 relative">
			<!-- Vertical line -->
			<div class="absolute left-[19px] top-0 bottom-0 w-px bg-zinc-800 sm:left-[23px]"></div>

			{#each timeline as step, i}
				<RevealOnScroll delay={i * 100}>
					<div class="relative pl-12 pb-10 sm:pl-14">
						<!-- Dot -->
						<div
							class="absolute left-2.5 top-1 h-4 w-4 rounded-full border-2 sm:left-3.5 sm:h-4.5 sm:w-4.5"
							style="border-color: {step.color}; background: {activeStep === i ? step.color : '#09090b'}"
						></div>

						<!-- Time label -->
						<span class="font-mono text-xs font-medium" style="color: {step.color}">{step.time}</span>

						<!-- Content card -->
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

		<!-- Explore detail button -->
		<RevealOnScroll delay={200}>
			<div class="mt-4 text-center">
				<button
					class="rounded-lg border border-cyan-400/30 bg-cyan-400/5 px-6 py-2.5 font-mono text-sm font-medium text-cyan-400 hover:bg-cyan-400/10 transition-colors cursor-pointer"
					onclick={() => { activeStep = null; showModal = true; }}
				>
					View All Ticket Flows
				</button>
			</div>
		</RevealOnScroll>
	</div>
</section>

<!-- Detail Modal -->
{#if showModal}
	<PathModal onclose={() => { showModal = false; activeStep = null; }}>
		<div class="mx-auto max-w-3xl px-6 py-20 sm:py-28">
			{#if activeStep !== null}
				<!-- Single step detail -->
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
							{#if step.ticket.target}
								<div class="pl-4">
									<span class="text-cyan-400">"target"</span><span class="text-zinc-600">: </span><span class="text-emerald-400">"{step.ticket.target}"</span><span class="text-zinc-600">,</span>
								</div>
							{/if}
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

			{:else}
				<!-- All ticket flows view -->
				<h2 class="font-mono text-2xl font-semibold text-zinc-100 sm:text-3xl">Every Arrow is a Ticket</h2>
				<p class="mt-4 text-base text-zinc-400 leading-relaxed">
					Every connection between plugins is authorized by a time-bound, scope-limited ticket issued by Portlama.
					No ticket, no access — even on the same infrastructure.
				</p>

				<div class="mt-10 space-y-4">
					{#each ticketFlows as flow}
						<div class="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5">
							<div class="flex flex-wrap items-center gap-2 text-sm">
								<span class="font-mono font-medium text-zinc-200">{flow.from}</span>
								<svg viewBox="0 0 24 24" class="h-4 w-4 text-zinc-600" fill="none" stroke="currentColor" stroke-width="2">
									<path d="M5 12h14M12 5l7 7-7 7"/>
								</svg>
								<span class="font-mono font-medium text-zinc-200">{flow.to}</span>
							</div>
							<div class="mt-2 flex flex-wrap items-center gap-3">
								<code class="rounded-md bg-zinc-800 px-2.5 py-1 font-mono text-[11px] text-amber-400">{flow.scope}</code>
								<span class="text-xs text-zinc-500">{flow.purpose}</span>
							</div>
						</div>
					{/each}
				</div>

				<!-- Final PR card -->
				<div class="mt-10 rounded-xl border border-emerald-400/20 bg-emerald-400/5 p-6">
					<div class="flex items-center gap-3">
						<svg viewBox="0 0 24 24" class="h-6 w-6 text-emerald-400" fill="none" stroke="currentColor" stroke-width="2">
							<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
						</svg>
						<h3 class="font-mono text-sm font-semibold text-emerald-400">Result: PR Ready by Morning</h3>
					</div>
					<div class="mt-3 rounded-lg bg-zinc-950 p-4 font-mono text-xs leading-relaxed">
						<div class="text-zinc-200">feat: dark mode support (#42)</div>
						<div class="mt-2 text-zinc-500">Automated by Caravana</div>
						<div class="text-zinc-500">Session: recorded (Shell)</div>
						<div class="text-zinc-500">Models used: llama3, codellama (Herd)</div>
						<div class="text-zinc-500">Codebase: synced from /org/app/ (Sync)</div>
					</div>
				</div>
			{/if}
		</div>
	</PathModal>
{/if}
