<script lang="ts">
	import { onMount } from 'svelte';

	let mounted = $state(false);

	onMount(() => {
		const timer = setTimeout(() => {
			mounted = true;
		}, 300);
		return () => clearTimeout(timer);
	});

	const locations = [
		{
			name: 'OFFICE CLOSET',
			color: '#64748b',
			machines: [
				{ name: 'Intel NUC', spec: 'i7 · 32GB · 2TB NVMe', power: '28W', color: '#a78bfa', roles: [{ label: 'Sync', color: 'violet' }, { label: 'Shell', color: 'emerald' }, { label: 'Caravana', color: 'orange' }] },
				{ name: 'Synology NAS', spec: '12TB RAID 5', power: '35W', color: '#64748b', roles: [{ label: 'backups', color: 'zinc' }, { label: 'archives', color: 'zinc' }] },
				{ name: 'Dell R730 #1', spec: '2x Xeon · 128GB ECC · RAID 10', power: null, color: '#38bdf8', roles: [{ label: 'staging', color: 'sky' }] },
				{ name: 'Dell R730 #2', spec: '2x Xeon · 128GB ECC · RAID 10', power: null, color: '#38bdf8', roles: [{ label: 'beta', color: 'emerald' }] },
				{ name: 'Dell OptiPlex', spec: 'i7 · 64GB · 2TB SSD', power: null, color: '#2dd4bf', roles: [{ label: 'alpha', color: 'amber' }, { label: 'DB', color: 'zinc' }] },
				{ name: 'Pi Cluster (x3)', spec: 'ARM · 24GB total · NVMe', power: '15W', color: '#fb7185', roles: [{ label: 'edge', color: 'rose' }, { label: 'ARM builds', color: 'zinc' }] },
			]
		},
		{
			name: "ALEX'S HOME",
			color: '#34d399',
			machines: [
				{ name: 'GPU Server', spec: 'RTX 4090 · Ryzen 9 · 64GB', power: null, color: '#fbbf24', roles: [{ label: 'Herd node', color: 'amber' }, { label: 'Llama 70B', color: 'zinc' }] },
				{ name: 'MacBook Pro', spec: 'M3 · daily driver', power: null, color: '#34d399', roles: [{ label: 'admin', color: 'emerald' }] },
			]
		},
		{
			name: "MARCO'S HOME",
			color: '#fbbf24',
			machines: [
				{ name: 'Mac Studio', spec: 'M2 Ultra · 64GB unified · 76 GPU', power: null, color: '#fbbf24', roles: [{ label: 'Herd node', color: 'amber' }, { label: 'native builds', color: 'zinc' }] },
				{ name: 'MacBook', spec: 'mobile', power: null, color: '#fbbf24', roles: [] },
			]
		},
		{
			name: 'CLOUD (NYC1)',
			color: '#22d3ee',
			machines: [
				{ name: 'DO Droplet', spec: '1 vCPU · 1GB · $6/mo', power: null, color: '#22d3ee', roles: [{ label: 'Portlama hub', color: 'cyan' }, { label: 'relay', color: 'zinc' }] },
				{ name: 'Spaces + H100', spec: 'S3 $5/mo + on-demand GPU', power: null, color: '#e879f9', roles: [{ label: 'training', color: 'fuchsia' }, { label: '~$3.50/run', color: 'zinc' }] },
			]
		}
	];

	const roleColorMap: Record<string, string> = {
		violet: 'text-violet-400 bg-violet-400/10',
		emerald: 'text-emerald-400 bg-emerald-400/10',
		orange: 'text-orange-400 bg-orange-400/10',
		sky: 'text-sky-400 bg-sky-400/10',
		amber: 'text-amber-400 bg-amber-400/10',
		rose: 'text-rose-400 bg-rose-400/10',
		cyan: 'text-cyan-400 bg-cyan-400/10',
		fuchsia: 'text-fuchsia-400 bg-fuchsia-400/10',
		zinc: 'text-zinc-400 bg-zinc-800',
	};
</script>

<!-- ── HARDWARE INVENTORY ── -->
<div class="max-w-4xl mx-auto px-4">
	<!-- Section header -->
	<div class="text-center mb-8 hw-fade" class:hw-visible={mounted} style="--delay: 0ms">
		<span class="font-mono text-[10px] font-medium uppercase tracking-[0.3em] text-zinc-500">
			what they're working with
		</span>
		<h3 class="font-mono text-2xl font-semibold text-zinc-100 sm:text-3xl mt-2">
			Hardware Inventory
		</h3>
		<p class="text-sm text-zinc-500 mt-2 max-w-lg mx-auto">
			Eleven machines across five locations. All secondhand or personal — no cloud VMs beyond one $6 droplet.
		</p>
	</div>

	<!-- Terminal-style inventory table -->
	<div
		class="hw-fade rounded-xl border border-zinc-800/60 bg-zinc-900/30 backdrop-blur-sm overflow-hidden"
		class:hw-visible={mounted}
		style="--delay: 400ms"
	>
		<!-- Terminal header -->
		<div class="flex items-center gap-2 px-4 py-2.5 border-b border-zinc-800/50">
			<span class="hw-dot" class:hw-dot-on={mounted}></span>
			<span class="font-mono text-xs text-zinc-500">inventory.yml</span>
			<span class="hw-cursor">_</span>
			<span class="ml-auto font-mono text-[10px] text-zinc-600">11 machines</span>
		</div>

		<!-- Inventory rows grouped by location -->
		<div class="divide-y divide-zinc-800/30">
			{#each locations as loc, li}
				{@const baseDelay = 600 + li * 400}
				<!-- Location header -->
				<div
					class="px-4 py-2 hw-row"
					class:hw-row-visible={mounted}
					style="--row-delay: {baseDelay}ms"
				>
					<span class="font-mono text-[10px] font-medium uppercase tracking-wider" style="color: {loc.color}; opacity: 0.7">
						{loc.name}
					</span>
				</div>

				<!-- Machine rows -->
				{#each loc.machines as machine, mi}
					<div
						class="grid grid-cols-[1fr_auto] sm:grid-cols-[180px_1fr_auto] items-center gap-x-3 gap-y-1 px-4 py-2.5 hw-row"
						class:hw-row-visible={mounted}
						style="--row-delay: {baseDelay + 120 + mi * 120}ms"
					>
						<!-- Name -->
						<div class="flex items-center gap-2">
							<span class="inline-block h-1.5 w-1.5 rounded-full shrink-0" style="background: {machine.color}"></span>
							<span class="font-mono text-xs font-medium" style="color: {machine.color}">{machine.name}</span>
						</div>

						<!-- Roles (shown on right on mobile, third col on desktop) -->
						<div class="flex flex-wrap gap-1 justify-end sm:order-3">
							{#each machine.roles as role}
								<span class="rounded px-1.5 py-0.5 font-mono text-[9px] {roleColorMap[role.color] ?? 'text-zinc-400 bg-zinc-800'}">{role.label}</span>
							{/each}
						</div>

						<!-- Spec (full width on mobile, middle col on desktop) -->
						<div class="col-span-2 sm:col-span-1 sm:order-2">
							<span class="font-mono text-[11px] text-zinc-500">{machine.spec}</span>
							{#if machine.power}
								<span class="font-mono text-[10px] text-zinc-600 ml-2">~{machine.power}</span>
							{/if}
						</div>
					</div>
				{/each}
			{/each}
		</div>
	</div>

	<!-- Deployment pipeline summary -->
	<div class="mt-6 hw-fade" class:hw-visible={mounted} style="--delay: 2600ms">
		<div class="rounded-xl border border-zinc-800 bg-zinc-950 p-4">
			<div class="flex flex-wrap items-center justify-center gap-3 text-xs font-mono">
				<span class="text-teal-400">alpha</span>
				<svg viewBox="0 0 16 16" class="h-3 w-3 text-zinc-600" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 8h6M8 5l3 3-3 3"/></svg>
				<span class="text-emerald-400">beta</span>
				<svg viewBox="0 0 16 16" class="h-3 w-3 text-zinc-600" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 8h6M8 5l3 3-3 3"/></svg>
				<span class="text-sky-400">staging</span>
				<svg viewBox="0 0 16 16" class="h-3 w-3 text-zinc-600" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 8h6M8 5l3 3-3 3"/></svg>
				<span class="text-cyan-400">production</span>
			</div>
			<p class="mt-2 text-center text-[11px] text-zinc-600">
				Each environment runs its own Portlama agent with isolated Sync scopes. Code promotes through the pipeline via ticket-scoped deploys.
			</p>
		</div>
	</div>
</div>

<style>
	/* ── Fade-up ── */
	.hw-fade {
		opacity: 0;
		transform: translateY(20px);
		transition:
			opacity 1s cubic-bezier(0.16, 1, 0.3, 1),
			transform 1s cubic-bezier(0.16, 1, 0.3, 1);
		transition-delay: var(--delay, 0ms);
	}

	.hw-visible {
		opacity: 1;
		transform: translateY(0);
	}

	/* ── Rows slide in from left ── */
	.hw-row {
		opacity: 0;
		transform: translateX(-14px);
		transition:
			opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1),
			transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
		transition-delay: var(--row-delay, 0ms);
	}

	.hw-row-visible {
		opacity: 1;
		transform: translateX(0);
	}

	/* ── Terminal status dot ── */
	.hw-dot {
		display: inline-block;
		height: 6px;
		width: 6px;
		border-radius: 9999px;
		background: rgba(34, 211, 238, 0);
		transition: background 0.8s ease;
		transition-delay: 500ms;
	}

	.hw-dot-on {
		background: rgba(34, 211, 238, 0.5);
		box-shadow: 0 0 6px rgba(34, 211, 238, 0.3);
	}

	/* ── Blinking cursor ── */
	.hw-cursor {
		animation: hw-blink 1.2s steps(1) 2.4s infinite;
		opacity: 0;
		color: var(--color-cyan-400);
		font-family: var(--font-mono);
		font-size: 12px;
	}

	@keyframes hw-blink {
		0%, 100% { opacity: 1; }
		50% { opacity: 0; }
	}
</style>
