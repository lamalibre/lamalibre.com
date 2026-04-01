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
		Sync: '#a78bfa'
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
			title: 'Sync agents register with Portlama',
			description:
				'Each device runs a Sync agent that registers with the Portlama instance. The Sync server runs on a Mac that acts as the central storage node. Agents connect through Portlama tunnels.',
			plugins: ['Sync', 'Portlama'],
			color: '#a78bfa',
			detail:
				'The Sync server stores files on local disk (or any S3-compatible storage). Agents maintain a persistent tunnel through Portlama. The server tracks file versions and handles conflict resolution.'
		},
		{
			time: 'Step 2',
			title: 'Onur gets full access, Ozgul gets read-only',
			description:
				'Portlama issues tickets with different scopes. Onur\'s desktop gets sync:read and sync:write on /org/app/. Ozgul\'s laptop gets sync:read only. Same server, same files — different permissions enforced by tickets.',
			plugins: ['Sync', 'Portlama'],
			color: '#22d3ee',
			ticket: {
				subject: 'onur-desktop',
				scopes: ['sync:read /org/app/**', 'sync:write /org/app/**'],
				expires: '2026-04-02T00:00:00Z'
			}
		},
		{
			time: 'Step 3',
			title: 'Onur saves a file',
			description:
				'Onur edits a file on his desktop. The Sync agent detects the change and pushes it to the Sync server through the Portlama tunnel. The server validates the ticket\'s write scope before accepting.',
			plugins: ['Sync'],
			color: '#a78bfa',
			detail:
				'Sync uses file system watchers for real-time change detection. Changes are pushed incrementally — only the diff, not the whole file. The server validates every write against the ticket\'s scope pattern.'
		},
		{
			time: 'Step 4',
			title: 'Ozgul receives the update',
			description:
				'The Sync server pushes the change to Ozgul\'s laptop. Her agent has sync:read on /org/app/, so she receives the file. She can view it, but any attempt to push changes back would be rejected.',
			plugins: ['Sync'],
			color: '#a78bfa',
			blocked: 'Ozgul\'s ticket only has sync:read — write attempts are rejected by the Sync server'
		},
		{
			time: 'Step 5',
			title: 'Ibrahim syncs two scopes',
			description:
				'Ibrahim\'s ticket includes both /org/app/ (shared) and /personal/ibrahim/ (private). He works on shared code and keeps personal notes. Onur and Ozgul never see his personal files — the scope boundary is enforced at the server.',
			plugins: ['Sync', 'Portlama'],
			color: '#f472b6',
			ticket: {
				subject: 'ibrahim-desktop',
				scopes: ['sync:read /org/app/**', 'sync:write /org/app/**', 'sync:read /personal/ibrahim/**', 'sync:write /personal/ibrahim/**'],
				expires: '2026-04-02T00:00:00Z'
			}
		},
		{
			time: 'Step 6',
			title: 'A file is deleted — archive kicks in',
			description:
				'Onur accidentally deletes a config file. Sync doesn\'t hard-delete — it moves the file to an archive with a timestamp. Onur realizes the mistake and restores it from the archive. iCloud-style safety net.',
			plugins: ['Sync'],
			color: '#a78bfa',
			detail:
				'Sync\'s archive works like iCloud\'s "Recently Deleted" — files are soft-deleted with a configurable retention period. Restoring a file from the archive pushes it back to all agents with the appropriate scope. No data is lost unless explicitly purged.'
		},
		{
			time: 'Step 7',
			title: 'Tickets expire at midnight',
			description:
				'All tickets expire at their scheduled time. Agents disconnect gracefully. Tomorrow, new tickets are issued. If a device is lost or compromised, simply don\'t issue a new ticket — access is revoked instantly.',
			plugins: ['Portlama'],
			color: '#22d3ee',
			detail:
				'Ticket expiry is the default access revocation mechanism. There\'s no need to manage SSH keys, rotate passwords, or update access control lists. A compromised device simply doesn\'t get a new ticket.'
		}
	];

	const scopeTable = [
		{ agent: 'Onur — desktop', orgRead: true, orgWrite: true, personalRead: false, personalWrite: false },
		{ agent: 'Ozgul — laptop', orgRead: true, orgWrite: false, personalRead: false, personalWrite: false },
		{ agent: 'Ibrahim — desktop', orgRead: true, orgWrite: true, personalRead: true, personalWrite: true }
	];
</script>

<svelte:head>
	<title>Sync Files Across Devices — Lamalibre Use Case</title>
	<link rel="canonical" href="https://lamalibre.com/use-case/file-sync" />
	<meta
		name="description"
		content="Bidirectional file sync with scoped permissions. Each device gets exactly the access its ticket allows. Archive and restore like iCloud, all self-hosted."
	/>
	<meta property="og:title" content="Sync Files Across Devices — Lamalibre Use Case" />
	<meta
		property="og:description"
		content="Bidirectional file sync with ticket-scoped permissions. Read-only for some, full write for others. Archive and restore like iCloud."
	/>
	<meta property="og:type" content="article" />
	<meta property="og:url" content="https://lamalibre.com/use-case/file-sync" />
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
						style="color: #a78bfa; background: #a78bfa15"
					>Sync</span>
					<span
						class="rounded-md px-2 py-0.5 font-mono text-[10px] font-medium"
						style="color: #22d3ee; background: #22d3ee15"
					>Portlama</span>
				</div>
				<h1 class="font-mono text-3xl font-semibold text-zinc-100 tracking-tight sm:text-4xl">
					Sync Files Across Devices
				</h1>
			</RevealOnScroll>

			<RevealOnScroll delay={120}>
				<p class="mt-4 max-w-2xl text-lg text-zinc-400 leading-relaxed">
					Bidirectional file sync with scoped permissions. Each device gets exactly the access its
					ticket allows — read-only for some, full write for others. Archive and restore like iCloud,
					all on your own infrastructure.
				</p>
			</RevealOnScroll>

			<!-- Scope matrix -->
			<RevealOnScroll delay={240}>
				<div class="mt-12 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 sm:p-8">
					<h3 class="font-mono text-xs font-medium text-zinc-400 uppercase tracking-wider mb-6">Permission Matrix</h3>
					<div class="overflow-x-auto">
						<table class="w-full text-left text-xs">
							<thead>
								<tr class="border-b border-zinc-800">
									<th class="py-2 pr-4 font-mono font-medium text-zinc-400">Agent</th>
									<th class="py-2 px-3 font-mono font-medium text-center" style="color: #a78bfa">/org read</th>
									<th class="py-2 px-3 font-mono font-medium text-center" style="color: #a78bfa">/org write</th>
									<th class="py-2 px-3 font-mono font-medium text-center" style="color: #f472b6">/personal read</th>
									<th class="py-2 px-3 font-mono font-medium text-center" style="color: #f472b6">/personal write</th>
								</tr>
							</thead>
							<tbody>
								{#each scopeTable as row}
									<tr class="border-b border-zinc-800/50">
										<td class="py-2 pr-4 text-zinc-300 font-mono">{row.agent}</td>
										<td class="py-2 px-3 text-center font-mono">
											{#if row.orgRead}
												<span class="text-emerald-400">&#10003;</span>
											{:else}
												<span class="text-zinc-700">—</span>
											{/if}
										</td>
										<td class="py-2 px-3 text-center font-mono">
											{#if row.orgWrite}
												<span class="text-emerald-400">&#10003;</span>
											{:else}
												<span class="text-red-400/60">&#10007;</span>
											{/if}
										</td>
										<td class="py-2 px-3 text-center font-mono">
											{#if row.personalRead}
												<span class="text-emerald-400">&#10003;</span>
											{:else}
												<span class="text-zinc-700">—</span>
											{/if}
										</td>
										<td class="py-2 px-3 text-center font-mono">
											{#if row.personalWrite}
												<span class="text-emerald-400">&#10003;</span>
											{:else}
												<span class="text-zinc-700">—</span>
											{/if}
										</td>
									</tr>
								{/each}
							</tbody>
						</table>
					</div>
					<p class="mt-4 text-xs text-zinc-600">
						Permissions are enforced at the Sync server level via Portlama tickets. No client-side trust.
					</p>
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
