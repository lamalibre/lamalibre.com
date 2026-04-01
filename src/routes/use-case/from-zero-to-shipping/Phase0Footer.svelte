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

<!-- ── BUDGET ── -->
<div class="max-w-4xl mx-auto px-4">
	<div class="text-center mb-8 foot-fade" class:foot-visible={mounted} style="--delay: 0ms">
		<span class="font-mono text-[10px] font-medium uppercase tracking-[0.3em] text-zinc-500">
			the numbers
		</span>
		<h3 class="font-mono text-2xl font-semibold text-zinc-100 sm:text-3xl mt-2">
			Budget
		</h3>
	</div>

	<div class="grid gap-4 sm:grid-cols-2 mb-8">
		<!-- Recurring -->
		<div class="foot-card rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5 sm:p-6" class:foot-card-visible={mounted} style="--card-delay: 300ms">
			<h4 class="font-mono text-xs font-medium text-zinc-500 uppercase tracking-wider mb-4">Recurring (monthly)</h4>
			<div class="grid gap-3 grid-cols-2">
				<div class="text-center">
					<div class="font-mono text-2xl font-semibold text-cyan-400">$6</div>
					<div class="text-[11px] text-zinc-500 mt-1">DO Droplet</div>
				</div>
				<div class="text-center">
					<div class="font-mono text-2xl font-semibold text-blue-400">$5</div>
					<div class="text-[11px] text-zinc-500 mt-1">DO Spaces</div>
				</div>
				<div class="text-center">
					<div class="font-mono text-2xl font-semibold text-fuchsia-400">~$15</div>
					<div class="text-[11px] text-zinc-500 mt-1">H100 bursts</div>
				</div>
				<div class="text-center">
					<div class="font-mono text-2xl font-semibold text-zinc-400">~$15</div>
					<div class="text-[11px] text-zinc-500 mt-1">Electricity (all hw)</div>
				</div>
			</div>
			<div class="mt-4 pt-3 border-t border-zinc-800 flex items-center justify-between">
				<div>
					<div class="font-mono text-3xl font-semibold text-emerald-400">~$41<span class="text-lg text-zinc-500">/mo</span></div>
				</div>
				<div class="text-right">
					<div class="font-mono text-[11px] text-zinc-500">vs. cloud-everything</div>
					<div class="font-mono text-lg text-red-400/60 line-through">$500+/mo</div>
				</div>
			</div>
		</div>

		<!-- One-time -->
		<div class="foot-card rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5 sm:p-6" class:foot-card-visible={mounted} style="--card-delay: 500ms">
			<h4 class="font-mono text-xs font-medium text-zinc-500 uppercase tracking-wider mb-4">One-time (used hardware)</h4>
			<div class="space-y-2.5">
				<div class="flex items-center justify-between text-[11px]">
					<span class="text-zinc-400">2x Dell R730 (staging + beta)</span>
					<span class="font-mono text-zinc-300">$500</span>
				</div>
				<div class="flex items-center justify-between text-[11px]">
					<span class="text-zinc-400">Dell OptiPlex (alpha + DB)</span>
					<span class="font-mono text-zinc-300">$150</span>
				</div>
				<div class="flex items-center justify-between text-[11px]">
					<span class="text-zinc-400">3x Raspberry Pi 5 (edge + ARM)</span>
					<span class="font-mono text-zinc-300">$240</span>
				</div>
				<div class="flex items-center justify-between text-[11px]">
					<span class="text-zinc-400">Intel NUC (Sync, Caravana, Shell)</span>
					<span class="font-mono text-zinc-300">$350</span>
				</div>
				<div class="flex items-center justify-between text-[11px]">
					<span class="text-zinc-400">Synology NAS (backups)</span>
					<span class="font-mono text-zinc-300">$400</span>
				</div>
			</div>
			<div class="mt-4 pt-3 border-t border-zinc-800 flex items-center justify-between">
				<div>
					<div class="font-mono text-3xl font-semibold text-amber-400">~$1,640</div>
					<div class="text-[11px] text-zinc-500 mt-1">one-time, all secondhand</div>
				</div>
				<div class="text-right">
					<div class="font-mono text-[11px] text-zinc-500">pays for itself in</div>
					<div class="font-mono text-lg text-emerald-400">~3 months</div>
				</div>
			</div>
		</div>
	</div>
</div>

<!-- ── EXTERNAL PEOPLE ── -->
<div class="max-w-4xl mx-auto px-4">
	<div class="foot-fade" class:foot-visible={mounted} style="--delay: 700ms">
		<h3 class="font-mono text-xs font-medium text-zinc-400 uppercase tracking-wider mb-4">External Access (Later)</h3>
	</div>
	<div class="grid gap-4 sm:grid-cols-2 mb-8">
		<div class="foot-card rounded-2xl border border-zinc-700/50 bg-zinc-900/50 p-5" class:foot-card-visible={mounted} style="--card-delay: 900ms">
			<div class="flex items-center gap-3 mb-3">
				<svg viewBox="0 0 40 40" class="h-9 w-9 shrink-0" aria-hidden="true">
					<circle cx="20" cy="20" r="19" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4"/>
					<circle cx="20" cy="15" r="6" fill="none" stroke="#94a3b8" stroke-width="1.2"/>
					<path d="M8 35c0-8 5.5-12 12-12s12 4 12 12" fill="none" stroke="#94a3b8" stroke-width="1.2"/>
				</svg>
				<div>
					<h4 class="font-mono text-sm font-semibold text-zinc-400">OSS Contributors</h4>
					<span class="font-mono text-[10px] text-zinc-600">ticket expires in 7 days</span>
				</div>
			</div>
			<p class="text-xs text-zinc-500 leading-relaxed">
				Read access to one OSS project. Shell access to CI runner only. Cannot see /product/, /freelance/, or other OSS projects.
			</p>
		</div>
		<div class="foot-card rounded-2xl border border-orange-400/20 bg-zinc-900/50 p-5" class:foot-card-visible={mounted} style="--card-delay: 1100ms">
			<div class="flex items-center gap-3 mb-3">
				<svg viewBox="0 0 40 40" class="h-9 w-9 shrink-0" aria-hidden="true">
					<circle cx="20" cy="20" r="19" fill="none" stroke="#f97316" stroke-width="1.5" stroke-dasharray="4"/>
					<circle cx="20" cy="15" r="6" fill="none" stroke="#f97316" stroke-width="1.2"/>
					<path d="M8 35c0-8 5.5-12 12-12s12 4 12 12" fill="none" stroke="#f97316" stroke-width="1.2"/>
				</svg>
				<div>
					<h4 class="font-mono text-sm font-semibold text-orange-400">Investor's Friend</h4>
					<span class="font-mono text-[10px] text-zinc-600">ticket expires in 30 days</span>
				</div>
			</div>
			<p class="text-xs text-zinc-500 leading-relaxed">
				Read/write access to /freelance/landing-page/ only. No visibility into product or OSS. Doesn't know the rest of the infrastructure exists.
			</p>
		</div>
	</div>
</div>

<!-- ── WHAT COMES NEXT ── -->
<div class="max-w-4xl mx-auto px-4">
	<div class="foot-card rounded-2xl border border-fuchsia-400/15 bg-gradient-to-br from-fuchsia-400/5 to-transparent p-6" class:foot-card-visible={mounted} style="--card-delay: 1400ms">
		<div class="flex items-center gap-2 mb-4">
			<svg viewBox="0 0 24 24" class="h-5 w-5 shrink-0 text-fuchsia-400/60" fill="none" stroke="currentColor" stroke-width="1.5">
				<path d="M13 10V3L4 14h7v7l9-11h-7z"/>
			</svg>
			<h3 class="font-mono text-sm font-semibold text-fuchsia-400/80">Now, let's fix all of this</h3>
		</div>
		<p class="text-xs text-zinc-500 leading-relaxed max-w-2xl mb-4">
			Over the next 11 phases, Alex will turn this scattered hardware into a unified infrastructure. One domain, one hub, one set of plugins.
			Each person gets exactly the access they need — scoped by tickets, enforced by mTLS, recorded for audit.
		</p>
		<!-- Before → After summary -->
		<div class="grid gap-3 sm:grid-cols-2 mb-4">
			<div class="foot-inner rounded-xl border border-red-400/10 bg-zinc-950/50 p-3" class:foot-inner-visible={mounted} style="--inner-delay: 1700ms">
				<div class="font-mono text-[9px] text-red-400/60 uppercase tracking-wider mb-2">Before</div>
				<div class="space-y-1.5 text-[11px] text-zinc-500">
					<div class="flex items-center gap-2"><span class="text-red-400/50">x</span> VPN + port forwarding</div>
					<div class="flex items-center gap-2"><span class="text-red-400/50">x</span> Shared SSH keys for everyone</div>
					<div class="flex items-center gap-2"><span class="text-red-400/50">x</span> Dropbox for code artifacts</div>
					<div class="flex items-center gap-2"><span class="text-red-400/50">x</span> GPUs stranded on desks</div>
					<div class="flex items-center gap-2"><span class="text-red-400/50">x</span> Manual deploys via SSH</div>
				</div>
			</div>
			<div class="foot-inner rounded-xl border border-emerald-400/10 bg-zinc-950/50 p-3" class:foot-inner-visible={mounted} style="--inner-delay: 1900ms">
				<div class="font-mono text-[9px] text-emerald-400/60 uppercase tracking-wider mb-2">After (Phase 11)</div>
				<div class="space-y-1.5 text-[11px] text-zinc-500">
					<div class="flex items-center gap-2"><span class="text-emerald-400/60">+</span> mTLS tunnels, zero port forwarding</div>
					<div class="flex items-center gap-2"><span class="text-emerald-400/60">+</span> Scoped tickets with expiration</div>
					<div class="flex items-center gap-2"><span class="text-emerald-400/60">+</span> Sync with isolated scope trees</div>
					<div class="flex items-center gap-2"><span class="text-emerald-400/60">+</span> Herd GPU pool for the whole team</div>
					<div class="flex items-center gap-2"><span class="text-emerald-400/60">+</span> Caravana overnight builds</div>
				</div>
			</div>
		</div>
		<div class="foot-fade flex flex-wrap gap-2" class:foot-visible={mounted} style="--delay: 2200ms">
			<span class="rounded px-2 py-0.5 font-mono text-[9px] text-cyan-400/80 bg-cyan-400/10 border border-cyan-400/15">Phase 1: DNS + Droplet</span>
			<span class="rounded px-2 py-0.5 font-mono text-[9px] text-violet-400/80 bg-violet-400/10 border border-violet-400/15">Phase 2: Portlama Hub</span>
			<span class="rounded px-2 py-0.5 font-mono text-[9px] text-emerald-400/80 bg-emerald-400/10 border border-emerald-400/15">Phase 3–4: Team</span>
			<span class="rounded px-2 py-0.5 font-mono text-[9px] text-amber-400/80 bg-amber-400/10 border border-amber-400/15">Phase 5: GPU Pool</span>
			<span class="rounded px-2 py-0.5 font-mono text-[9px] text-zinc-400/80 bg-zinc-800 border border-zinc-700/50">+6 more</span>
		</div>
		<p class="foot-fade mt-4 text-[11px] text-fuchsia-400/70 font-mono" class:foot-visible={mounted} style="--delay: 2500ms">Click "Next" to begin Phase 1.</p>
	</div>
</div>

<style>
	/* ── Fade-up ── */
	.foot-fade {
		opacity: 0;
		transform: translateY(20px);
		transition:
			opacity 1s cubic-bezier(0.16, 1, 0.3, 1),
			transform 1s cubic-bezier(0.16, 1, 0.3, 1);
		transition-delay: var(--delay, 0ms);
	}

	.foot-visible {
		opacity: 1;
		transform: translateY(0);
	}

	/* ── Card entrance ── */
	.foot-card {
		opacity: 0;
		transform: translateY(24px) scale(0.96);
		transition:
			opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1),
			transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);
		transition-delay: var(--card-delay, 0ms);
	}

	.foot-card-visible {
		opacity: 1;
		transform: translateY(0) scale(1);
	}

	/* ── Before/After inner panels ── */
	.foot-inner {
		opacity: 0;
		transform: translateX(-12px);
		transition:
			opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1),
			transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
		transition-delay: var(--inner-delay, 0ms);
	}

	.foot-inner-visible {
		opacity: 1;
		transform: translateX(0);
	}
</style>
