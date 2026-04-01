<script lang="ts">
	import { onMount } from 'svelte';

	let mounted = $state(false);
	let hoveredIdx = $state(-1);
	let autoRotate = $state(true);
	let autoIdx = $state(0);
	let autoTimer = $state<ReturnType<typeof setTimeout> | null>(null);

	onMount(() => {
		const t = setTimeout(() => { mounted = true; }, 300);
		return () => {
			clearTimeout(t);
			if (autoTimer) clearTimeout(autoTimer);
		};
	});

	// Auto-rotate through servers, showing each one's expand
	$effect(() => {
		if (!autoRotate || !mounted) return;

		const idx = autoIdx;
		hoveredIdx = idx;

		autoTimer = setTimeout(() => {
			autoIdx = (idx + 1) % servers.length;
		}, 1200);

		return () => {
			if (autoTimer) clearTimeout(autoTimer);
		};
	});

	function onServerHover(i: number) {
		autoRotate = false;
		hoveredIdx = i;
	}

	function onServerLeave() {
		hoveredIdx = -1;
	}

	// ── Layout constants (960x700) ──
	const BW = 145;
	const BH = 52;
	const AY = 610; // Actors Y

	// Service box dimensions
	const SBW = 120;
	const SBH = 70;
	const SBG = 10;
	const SBP = 20;
	const SBY0 = 80;
	const EXPAND_H = SBY0 + SBH + 15; // 165

	function expandW(svcCount: number): number {
		return SBP * 2 + svcCount * SBW + (svcCount - 1) * SBG;
	}

	// ── Server data ──
	interface Service {
		name: string;
		color: string;
		scopes: string[];
	}

	interface ServerDef {
		name: string;
		spec: string;
		color: string;
		fx: number;
		fy: number;
		ex: number;
		ey: number;
		ca: number[];
		services: Service[];
	}

	const servers: ServerDef[] = [
		{
			name: 'Intel NUC', spec: 'i7 · 32GB · 2TB NVMe', color: '#a78bfa',
			fx: 25, fy: 155, ex: 5, ey: 217, ca: [0, 1, 2, 3, 4, 5],
			services: [
				{ name: 'Sync', color: '#a78bfa', scopes: ['/product', '/oss'] },
				{ name: 'Shell', color: '#34d399', scopes: ['/product', '/oss'] },
				{ name: 'Caravana', color: '#fb923c', scopes: ['/product'] }
			]
		},
		{
			name: 'NAS', spec: '12TB RAID', color: '#64748b',
			fx: 180, fy: 155, ex: 42, ey: 217, ca: [],
			services: [
				{ name: 'Backups', color: '#64748b', scopes: ['/product', '/oss'] },
				{ name: 'Sync Archives', color: '#a78bfa', scopes: ['/product', '/oss'] },
				{ name: 'Build Artifacts', color: '#fb923c', scopes: ['/product'] }
			]
		},
		{
			name: 'R730 #1', spec: '128GB · staging', color: '#38bdf8',
			fx: 335, fy: 155, ex: 262, ey: 217, ca: [0, 1],
			services: [
				{ name: 'Staging Env', color: '#38bdf8', scopes: ['/product (staging)'] },
				{ name: 'Portlama Agent', color: '#a78bfa', scopes: ['/product'] }
			]
		},
		{
			name: 'R730 #2', spec: '128GB · beta', color: '#38bdf8',
			fx: 490, fy: 155, ex: 417, ey: 217, ca: [],
			services: [
				{ name: 'Beta Env', color: '#38bdf8', scopes: ['/product (beta)'] },
				{ name: 'Portlama Agent', color: '#a78bfa', scopes: ['/product'] }
			]
		},
		{
			name: 'OptiPlex', spec: '64GB · alpha', color: '#2dd4bf',
			fx: 25, fy: 240, ex: 5, ey: 302, ca: [],
			services: [
				{ name: 'Alpha Env', color: '#2dd4bf', scopes: ['/product (alpha)'] },
				{ name: 'DB + Services', color: '#60a5fa', scopes: ['/product'] }
			]
		},
		{
			name: 'Pi (x3)', spec: 'ARM · 24GB', color: '#fb7185',
			fx: 180, fy: 240, ex: 42, ey: 302, ca: [],
			services: [
				{ name: 'Edge Testing', color: '#fb7185', scopes: ['/product (edge)'] },
				{ name: 'ARM Builds', color: '#34d399', scopes: ['/product'] },
				{ name: 'Monitoring', color: '#fbbf24', scopes: ['/product'] }
			]
		},
		{
			name: 'GPU Server', spec: '4090 · 64GB', color: '#fbbf24',
			fx: 680, fy: 155, ex: 607, ey: 217, ca: [0, 1, 2],
			services: [
				{ name: 'Ollama (Herd)', color: '#fbbf24', scopes: ['/product (inference)'] },
				{ name: 'Training FB', color: '#fb923c', scopes: ['/product'] }
			]
		},
		{
			name: 'Mac Studio', spec: 'M2 Ultra · 64GB', color: '#fbbf24',
			fx: 680, fy: 272, ex: 607, ey: 334, ca: [2],
			services: [
				{ name: 'Ollama (Herd)', color: '#fbbf24', scopes: ['/product (inference)'] },
				{ name: 'Native Builds', color: '#34d399', scopes: ['/product (builds)'] }
			]
		},
		{
			name: 'DO Droplet', spec: '$6/mo · Hub', color: '#22d3ee',
			fx: 320, fy: 30, ex: 182, ey: 92, ca: [0, 1, 2, 3, 6],
			services: [
				{ name: 'Portlama Hub', color: '#22d3ee', scopes: ['all scopes'] },
				{ name: 'Tunnel Relay', color: '#38bdf8', scopes: ['(public endpoint)'] },
				{ name: 'Ticket Issuer', color: '#a78bfa', scopes: ['(auth)'] }
			]
		},
		{
			name: 'Spaces + H100', spec: 'S3 + GPU', color: '#e879f9',
			fx: 500, fy: 30, ex: 427, ey: 92, ca: [],
			services: [
				{ name: 'S3 Storage', color: '#e879f9', scopes: ['/product', '/oss'] },
				{ name: 'GPU Training', color: '#fbbf24', scopes: ['/product (training)'] }
			]
		}
	];

	// ── Actors (0-3 = team, 4-6 = external) ──
	const actors = [
		{ name: 'Alex', color: '#34d399', x: 70, ext: false },
		{ name: 'Sara', color: '#60a5fa', x: 195, ext: false },
		{ name: 'Marco', color: '#fbbf24', x: 320, ext: false },
		{ name: 'Lina', color: '#f472b6', x: 445, ext: false },
		{ name: "Investor's Friend", color: '#f97316', x: 580, ext: true },
		{ name: 'OSS Contributors', color: '#94a3b8', x: 730, ext: true },
		{ name: 'SaaS Users', color: '#38bdf8', x: 880, ext: true }
	];

	// ── Location borders (topology area: y=10-340) ──
	const locs = [
		{ name: 'OFFICE CLOSET', color: '#64748b', x: 10, y: 130, w: 645, h: 185, lx: 25, ly: 147 },
		{ name: "ALEX'S HOME", color: '#34d399', x: 665, y: 130, w: 175, h: 88, lx: 680, ly: 147 },
		{ name: "MARCO'S HOME", color: '#fbbf24', x: 665, y: 250, w: 175, h: 88, lx: 680, ly: 267 },
		{ name: 'CLOUD (NYC1)', color: '#22d3ee', x: 300, y: 10, w: 365, h: 85, lx: 315, ly: 27 }
	];
</script>

<!-- ── INTERACTIVE TOPOLOGY ── -->
<div class="px-4">
	<!-- Section header -->
	<div class="text-center mb-6 max-w-2xl mx-auto topo-fade" class:topo-on={mounted} style="--delay: 0ms">
		<span class="font-mono text-[10px] font-medium uppercase tracking-[0.3em] text-zinc-500">
			five locations, eleven machines
		</span>
		<h3 class="font-mono text-2xl font-semibold text-zinc-100 sm:text-3xl mt-2">
			Physical Topology
		</h3>
		<p class="text-sm text-zinc-500 mt-2 max-w-lg mx-auto">
			Hover a server to see what it runs.
		</p>
	</div>

	<!-- SVG container -->
	<div
		class="overflow-x-auto topo-fade"
		class:topo-on={mounted}
		style="--delay: 300ms"
	>
		<svg
			viewBox="0 0 960 700"
			class="w-full"
			style="height: auto; min-width: 740px; min-height: 500px;"
			role="img"
			aria-label="Interactive topology diagram showing NovaCraft infrastructure across five locations"
		>
			<!-- ══════════════════════════════════════ -->
			<!-- ZONE 1: Topology (y=10-340)           -->
			<!-- ══════════════════════════════════════ -->

			<!-- Location borders -->
			{#each locs as l}
				<g>
					<rect
						x={l.x} y={l.y} width={l.w} height={l.h} rx="8"
						fill="none" stroke={l.color} stroke-width="1" stroke-dasharray="6" opacity="0.3"
					/>
					<text x={l.lx} y={l.ly} fill={l.color} font-family="monospace" font-size="10" opacity="0.6">
						{l.name}
					</text>
				</g>
			{/each}

			<!-- Internet line -->
			<line x1="0" y1="115" x2="960" y2="115" stroke="#27272a" stroke-width="0.5" stroke-dasharray="3"/>
			<text x="930" y="111" fill="#27272a" font-family="monospace" font-size="8" text-anchor="end">INTERNET</text>

			<!-- All servers (compact boxes with hover) -->
			{#each servers as srv, i}
				<!-- svelte-ignore a11y_no_static_element_interactions -->
				<g
					class="topo-box"
					transform="translate({srv.fx}, {srv.fy})"
					onmouseenter={() => onServerHover(i)}
					onmouseleave={onServerLeave}
				>
					<rect width={BW} height={BH} rx="6" fill="#09090b"
						stroke={srv.color} stroke-width={hoveredIdx === i ? 1.5 : 1}
					/>
					<text x={BW / 2} y="22" fill={srv.color} font-family="monospace" font-size="11" text-anchor="middle">{srv.name}</text>
					<text x={BW / 2} y="39" fill="#3f3f46" font-family="monospace" font-size="9" text-anchor="middle">{srv.spec}</text>
				</g>
			{/each}

			<!-- VPN dashed lines -->
			<g>
				<line x1="330" y1="130" x2="440" y2="95" stroke="#22d3ee" stroke-width="0.8" stroke-dasharray="4" opacity="0.3"/>
				<line x1="750" y1="130" x2="540" y2="95" stroke="#22d3ee" stroke-width="0.8" stroke-dasharray="4" opacity="0.3"/>
				<line x1="750" y1="250" x2="540" y2="95" stroke="#22d3ee" stroke-width="0.8" stroke-dasharray="4" opacity="0.2"/>
				<text x="430" y="108" fill="#22d3ee" font-family="monospace" font-size="18" text-anchor="middle" opacity="0.4">?</text>
			</g>

			<!-- ══════════════════════════════════════ -->
			<!-- Connection lines (hover-driven)        -->
			<!-- ══════════════════════════════════════ -->

			{#each servers as srv, si}
				{@const ew = expandW(srv.services.length)}
				{@const tx = srv.ex + ew / 2}
				{@const ty = srv.ey + EXPAND_H + 8}
				{@const active = hoveredIdx === si}
				{#each actors as actor, ai}
					{@const connected = active && srv.ca.includes(ai)}
					{@const denied = active && srv.ca.length > 0 && !connected}
					{@const midX = (actor.x + tx) / 2}
					{@const midY = (AY - 15 + ty) / 2}
					<line
						x1={actor.x} y1={AY - 15}
						x2={tx} y2={ty}
						stroke={actor.color} stroke-width="1" stroke-dasharray="5"
						class="topo-el" style="opacity: {connected ? 0.35 : 0}"
					/>
					<line
						x1={actor.x} y1={AY - 15}
						x2={tx} y2={ty}
						stroke="#ef4444" stroke-width="0.8" stroke-dasharray="4"
						class="topo-el" style="opacity: {denied ? 0.25 : 0}"
					/>
					<text
						x={midX} y={midY + 4} text-anchor="middle"
						fill="#ef4444" font-family="monospace" font-size="14" font-weight="700"
						class="topo-el" style="opacity: {denied ? 0.5 : 0}"
					>×</text>
				{/each}
			{/each}

			<!-- ══════════════════════════════════════ -->
			<!-- Expanded server views (hover-driven)   -->
			<!-- ══════════════════════════════════════ -->

			{#each servers as srv, i}
				{@const vis = hoveredIdx === i}
				{@const ew = expandW(srv.services.length)}
				<!-- svelte-ignore a11y_no_static_element_interactions -->
				<g
					class="topo-el"
					style="opacity: {vis ? 1 : 0}; pointer-events: {vis ? 'auto' : 'none'}"
					transform="translate({srv.ex}, {srv.ey})"
					onmouseenter={() => onServerHover(i)}
					onmouseleave={onServerLeave}
				>
					<rect width={ew} height={EXPAND_H} rx="10" fill="#09090b" stroke={srv.color} stroke-width="1.5"/>
					<text x={ew / 2} y="32" text-anchor="middle" fill={srv.color} font-family="monospace" font-size="15" font-weight="600">{srv.name}</text>
					<text x={ew / 2} y="54" text-anchor="middle" fill="#3f3f46" font-family="monospace" font-size="10">{srv.spec}</text>
					<line x1="20" y1="68" x2={ew - 20} y2="68" stroke="#27272a" stroke-width="0.5"/>

					<!-- Services -->
					{#each srv.services as svc, si}
						{@const sx = SBP + si * (SBW + SBG)}
						<g transform="translate({sx}, {SBY0})">
							<rect width={SBW} height={SBH} rx="6" fill="none" stroke={svc.color} stroke-width="0.8" opacity="0.5"/>
							<text x={SBW / 2} y="24" text-anchor="middle" fill={svc.color} font-family="monospace" font-size="12">{svc.name}</text>
							{#each svc.scopes as scope, sci}
								<text x={SBW / 2} y={42 + sci * 15} text-anchor="middle" fill="#52525b" font-family="monospace" font-size="9">{scope}</text>
							{/each}
						</g>
					{/each}
				</g>
			{/each}

			<!-- ══════════════════════════════════════ -->
			<!-- Closing text + actors                  -->
			<!-- ══════════════════════════════════════ -->

			<text
				x="480" y="560" fill="#3f3f46" font-family="monospace" font-size="11" text-anchor="middle"
			>
				All connected via... what exactly? That's the problem.
			</text>

			<!-- Actors (bottom-anchored, always visible) -->
			{#each actors as actor}
				<g>
					<circle
						cx={actor.x} cy={AY} r="10" fill="none"
						stroke={actor.color} stroke-width="1.5" opacity="0.6"
						stroke-dasharray={actor.ext ? '3 2' : 'none'}
					/>
					<text
						x={actor.x} y={AY + 26} text-anchor="middle"
						fill={actor.color} font-family="monospace" font-size="11" font-weight="500"
						opacity={actor.ext ? 0.6 : 0.8}
					>{actor.name}</text>
				</g>
			{/each}
		</svg>
	</div>
</div>

<style>
	.topo-fade {
		opacity: 0;
		transform: translateY(20px);
		transition:
			opacity 1s cubic-bezier(0.16, 1, 0.3, 1),
			transform 1s cubic-bezier(0.16, 1, 0.3, 1);
		transition-delay: var(--delay, 0ms);
	}

	.topo-on {
		opacity: 1;
		transform: translateY(0);
	}

	.topo-el {
		transition: opacity 0.4s cubic-bezier(0.16, 1, 0.3, 1);
	}

	.topo-box {
		cursor: pointer;
	}
</style>
