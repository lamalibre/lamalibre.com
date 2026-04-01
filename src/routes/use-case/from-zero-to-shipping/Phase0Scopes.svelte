<script lang="ts">
	import { onMount } from 'svelte';

	let mounted = $state(false);

	onMount(() => {
		const timer = setTimeout(() => {
			mounted = true;
		}, 300);
		return () => clearTimeout(timer);
	});
</script>

<!-- ── WORKSTREAMS ── -->
<div class="max-w-4xl mx-auto px-4">
	<!-- Section header -->
	<div class="text-center mb-8 scope-fade" class:scope-visible={mounted} style="--delay: 0ms">
		<span class="font-mono text-[10px] font-medium uppercase tracking-[0.3em] text-zinc-500">
			three isolated worlds
		</span>
		<h3 class="font-mono text-2xl font-semibold text-zinc-100 sm:text-3xl mt-2">
			Scopes & Access
		</h3>
	</div>

	<div class="grid gap-4 sm:grid-cols-3 mb-8">
		<div class="scope-card rounded-2xl border border-cyan-400/20 bg-zinc-900/50 p-5" class:scope-card-visible={mounted} style="--card-delay: 300ms">
			<div class="flex items-center gap-2 mb-2">
				<div class="scope-dot h-2 w-2 rounded-full bg-cyan-400" class:scope-dot-on={mounted} style="--dot-delay: 600ms"></div>
				<h4 class="font-mono text-sm font-semibold text-cyan-400">/product/**</h4>
			</div>
			<p class="text-xs text-zinc-500 leading-relaxed">Proprietary SaaS platform + native apps. Training data, model weights, customer configs. Full team access (Lina read-only except design).</p>
		</div>
		<div class="scope-card rounded-2xl border border-violet-400/20 bg-zinc-900/50 p-5" class:scope-card-visible={mounted} style="--card-delay: 500ms">
			<div class="flex items-center gap-2 mb-2">
				<div class="scope-dot h-2 w-2 rounded-full bg-violet-400" class:scope-dot-on={mounted} style="--dot-delay: 800ms"></div>
				<h4 class="font-mono text-sm font-semibold text-violet-400">/oss/**</h4>
			</div>
			<p class="text-xs text-zinc-500 leading-relaxed">Two open source libraries the product depends on. External contributors get scoped, time-limited tickets to one project at a time.</p>
		</div>
		<div class="scope-card rounded-2xl border border-orange-400/20 bg-zinc-900/50 p-5" class:scope-card-visible={mounted} style="--card-delay: 700ms">
			<div class="flex items-center gap-2 mb-2">
				<div class="scope-dot h-2 w-2 rounded-full bg-orange-400" class:scope-dot-on={mounted} style="--dot-delay: 1000ms"></div>
				<h4 class="font-mono text-sm font-semibold text-orange-400">/freelance/**</h4>
			</div>
			<p class="text-xs text-zinc-500 leading-relaxed">Investor favor tasks. Completely isolated. The investor's friend works here and has zero visibility into product or OSS scopes.</p>
		</div>
	</div>
</div>

<!-- ── ACCESS REQUIREMENTS MATRIX ── -->
<div class="max-w-4xl mx-auto px-4">
	<div class="scope-fade" class:scope-visible={mounted} style="--delay: 900ms">
		<h3 class="font-mono text-xs font-medium text-zinc-400 uppercase tracking-wider mb-2">Desired Access Matrix</h3>
		<p class="text-xs text-zinc-600 mb-4">This is what NovaCraft needs. Today, everyone has access to everything. The gap between this table and reality is the problem.</p>
	</div>
	<div class="scope-fade rounded-2xl border border-zinc-800 bg-zinc-900/50 overflow-hidden" class:scope-visible={mounted} style="--delay: 1100ms">
		<div class="overflow-x-auto">
			<table class="w-full text-[11px]">
				<caption class="sr-only">Access requirements matrix: desired permissions for each team member across scopes and services</caption>
				<thead>
					<tr class="border-b border-zinc-800">
						<th scope="col" class="text-left font-mono font-medium text-zinc-500 px-4 py-3">Person</th>
						<th scope="col" class="text-center font-mono font-medium text-cyan-400/70 px-3 py-3">/product</th>
						<th scope="col" class="text-center font-mono font-medium text-violet-400/70 px-3 py-3">/oss</th>
						<th scope="col" class="text-center font-mono font-medium text-orange-400/70 px-3 py-3">/freelance</th>
						<th scope="col" class="text-center font-mono font-medium text-amber-400/70 px-3 py-3">GPU</th>
						<th scope="col" class="text-center font-mono font-medium text-emerald-400/70 px-3 py-3">Shell</th>
						<th scope="col" class="text-center font-mono font-medium text-zinc-500 px-3 py-3">Expires</th>
					</tr>
				</thead>
				<tbody>
					<tr class="border-b border-zinc-800/50">
						<td class="px-4 py-2.5 font-mono text-emerald-400">Alex <span class="text-zinc-600">(admin)</span></td>
						<td class="text-center px-3 py-2.5"><span class="text-emerald-400">rw</span></td>
						<td class="text-center px-3 py-2.5"><span class="text-emerald-400">rw</span></td>
						<td class="text-center px-3 py-2.5"><span class="text-emerald-400">rw</span></td>
						<td class="text-center px-3 py-2.5"><span class="text-emerald-400">all</span></td>
						<td class="text-center px-3 py-2.5"><span class="text-emerald-400">all</span></td>
						<td class="text-center px-3 py-2.5 text-zinc-600">never</td>
					</tr>
					<tr class="border-b border-zinc-800/50">
						<td class="px-4 py-2.5 font-mono text-blue-400">Sara</td>
						<td class="text-center px-3 py-2.5"><span class="text-emerald-400">rw</span></td>
						<td class="text-center px-3 py-2.5"><span class="text-emerald-400">rw</span></td>
						<td class="text-center px-3 py-2.5"><span class="text-zinc-600">--</span></td>
						<td class="text-center px-3 py-2.5"><span class="text-emerald-400">yes</span></td>
						<td class="text-center px-3 py-2.5"><span class="text-emerald-400">yes</span></td>
						<td class="text-center px-3 py-2.5 text-zinc-600">never</td>
					</tr>
					<tr class="border-b border-zinc-800/50">
						<td class="px-4 py-2.5 font-mono text-amber-400">Marco</td>
						<td class="text-center px-3 py-2.5"><span class="text-emerald-400">rw</span></td>
						<td class="text-center px-3 py-2.5"><span class="text-emerald-400">rw</span></td>
						<td class="text-center px-3 py-2.5"><span class="text-zinc-600">--</span></td>
						<td class="text-center px-3 py-2.5"><span class="text-emerald-400">yes</span></td>
						<td class="text-center px-3 py-2.5"><span class="text-emerald-400">yes</span></td>
						<td class="text-center px-3 py-2.5 text-zinc-600">never</td>
					</tr>
					<tr class="border-b border-zinc-800/50">
						<td class="px-4 py-2.5 font-mono text-pink-400">Lina</td>
						<td class="text-center px-3 py-2.5"><span class="text-zinc-400">read</span></td>
						<td class="text-center px-3 py-2.5"><span class="text-zinc-400">read</span></td>
						<td class="text-center px-3 py-2.5"><span class="text-zinc-600">--</span></td>
						<td class="text-center px-3 py-2.5"><span class="text-zinc-600">--</span></td>
						<td class="text-center px-3 py-2.5"><span class="text-zinc-600">--</span></td>
						<td class="text-center px-3 py-2.5 text-zinc-600">never</td>
					</tr>
					<tr class="border-b border-zinc-800/50 opacity-50">
						<td class="px-4 py-2.5 font-mono text-zinc-500">OSS Contributor</td>
						<td class="text-center px-3 py-2.5"><span class="text-red-400/60">no</span></td>
						<td class="text-center px-3 py-2.5"><span class="text-zinc-400">read(1)</span></td>
						<td class="text-center px-3 py-2.5"><span class="text-red-400/60">no</span></td>
						<td class="text-center px-3 py-2.5"><span class="text-red-400/60">no</span></td>
						<td class="text-center px-3 py-2.5"><span class="text-zinc-400">CI</span></td>
						<td class="text-center px-3 py-2.5 text-amber-400/60">7 days</td>
					</tr>
					<tr class="opacity-50">
						<td class="px-4 py-2.5 font-mono text-zinc-500">Investor's Friend</td>
						<td class="text-center px-3 py-2.5"><span class="text-red-400/60">no</span></td>
						<td class="text-center px-3 py-2.5"><span class="text-red-400/60">no</span></td>
						<td class="text-center px-3 py-2.5"><span class="text-emerald-400">rw(1)</span></td>
						<td class="text-center px-3 py-2.5"><span class="text-red-400/60">no</span></td>
						<td class="text-center px-3 py-2.5"><span class="text-red-400/60">no</span></td>
						<td class="text-center px-3 py-2.5 text-amber-400/60">30 days</td>
					</tr>
				</tbody>
			</table>
		</div>
		<div class="px-4 py-2.5 border-t border-zinc-800">
			<span class="text-[10px] text-zinc-600">Faded rows arrive later.</span>
			<span class="text-[10px] text-red-400/50 ml-1">Today: shared SSH keys, no scoping, no expiration, no audit trail.</span>
		</div>
	</div>
</div>

<style>
	/* ── Fade-up ── */
	.scope-fade {
		opacity: 0;
		transform: translateY(20px);
		transition:
			opacity 1s cubic-bezier(0.16, 1, 0.3, 1),
			transform 1s cubic-bezier(0.16, 1, 0.3, 1);
		transition-delay: var(--delay, 0ms);
	}

	.scope-visible {
		opacity: 1;
		transform: translateY(0);
	}

	/* ── Scope cards ── */
	.scope-card {
		opacity: 0;
		transform: translateY(24px) scale(0.96);
		transition:
			opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1),
			transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);
		transition-delay: var(--card-delay, 0ms);
	}

	.scope-card-visible {
		opacity: 1;
		transform: translateY(0) scale(1);
	}

	/* ── Status dots light up ── */
	.scope-dot {
		opacity: 0.2;
		box-shadow: none;
		transition:
			opacity 0.8s ease,
			box-shadow 0.8s ease;
		transition-delay: var(--dot-delay, 0ms);
	}

	.scope-dot-on {
		opacity: 1;
		box-shadow: 0 0 8px currentColor;
	}
</style>
