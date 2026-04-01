<script lang="ts">
	// Phase 0 sub-component — no props needed
</script>

<!-- ── DEPLOYMENT HARDWARE ── -->
<div>
	<h3 class="font-mono text-xs font-medium text-zinc-400 uppercase tracking-wider mb-2">Deployment & Staging Hardware</h3>
	<p class="text-xs text-zinc-600 mb-4">Secondhand and budget hardware running alpha, beta, and staging environments. Total cost: under $800 one-time.</p>
	<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
		<!-- Dell R730 #1 -->
		<div class="rounded-2xl border border-sky-400/20 bg-zinc-900/50 p-5">
			<div class="flex items-center gap-3 mb-3">
				<svg viewBox="0 0 36 36" class="h-9 w-9 shrink-0" aria-hidden="true">
					<rect x="2" y="10" width="32" height="6" rx="2" fill="none" stroke="#38bdf8" stroke-width="1.3"/>
					<rect x="2" y="20" width="32" height="6" rx="2" fill="none" stroke="#38bdf8" stroke-width="1.3"/>
					<circle cx="30" cy="13" r="1.5" fill="#38bdf8" opacity="0.6"/>
					<circle cx="30" cy="23" r="1.5" fill="#38bdf8" opacity="0.6"/>
					<line x1="6" y1="13" x2="14" y2="13" stroke="#38bdf8" stroke-width="0.8" opacity="0.4"/>
					<line x1="6" y1="23" x2="14" y2="23" stroke="#38bdf8" stroke-width="0.8" opacity="0.4"/>
				</svg>
				<div>
					<h4 class="font-mono text-sm font-semibold text-sky-400">Dell R730 #1</h4>
					<span class="font-mono text-[10px] text-zinc-500">rack · office closet</span>
				</div>
			</div>
			<div class="space-y-1.5 text-[11px]">
				<div class="flex justify-between"><span class="text-zinc-500">CPU</span><span class="text-zinc-300 font-mono">2x Xeon E5-2680 v4</span></div>
				<div class="flex justify-between"><span class="text-zinc-500">RAM</span><span class="text-zinc-300 font-mono">128 GB DDR4 ECC</span></div>
				<div class="flex justify-between"><span class="text-zinc-500">Storage</span><span class="text-zinc-300 font-mono">4 x 1TB SSD (RAID 10)</span></div>
				<div class="flex justify-between"><span class="text-zinc-500">Cost</span><span class="text-zinc-300 font-mono">~$250 used</span></div>
			</div>
			<div class="mt-3 flex flex-wrap gap-1">
				<span class="rounded px-1.5 py-0.5 font-mono text-[9px] text-sky-400 bg-sky-400/10">staging</span>
				<span class="rounded px-1.5 py-0.5 font-mono text-[9px] text-zinc-400 bg-zinc-800">Portlama agent</span>
			</div>
		</div>

		<!-- Dell R730 #2 -->
		<div class="rounded-2xl border border-sky-400/20 bg-zinc-900/50 p-5">
			<div class="flex items-center gap-3 mb-3">
				<svg viewBox="0 0 36 36" class="h-9 w-9 shrink-0" aria-hidden="true">
					<rect x="2" y="10" width="32" height="6" rx="2" fill="none" stroke="#38bdf8" stroke-width="1.3"/>
					<rect x="2" y="20" width="32" height="6" rx="2" fill="none" stroke="#38bdf8" stroke-width="1.3"/>
					<circle cx="30" cy="13" r="1.5" fill="#38bdf8" opacity="0.6"/>
					<circle cx="30" cy="23" r="1.5" fill="#38bdf8" opacity="0.6"/>
					<line x1="6" y1="13" x2="14" y2="13" stroke="#38bdf8" stroke-width="0.8" opacity="0.4"/>
					<line x1="6" y1="23" x2="14" y2="23" stroke="#38bdf8" stroke-width="0.8" opacity="0.4"/>
				</svg>
				<div>
					<h4 class="font-mono text-sm font-semibold text-sky-400">Dell R730 #2</h4>
					<span class="font-mono text-[10px] text-zinc-500">rack · office closet</span>
				</div>
			</div>
			<div class="space-y-1.5 text-[11px]">
				<div class="flex justify-between"><span class="text-zinc-500">CPU</span><span class="text-zinc-300 font-mono">2x Xeon E5-2680 v4</span></div>
				<div class="flex justify-between"><span class="text-zinc-500">RAM</span><span class="text-zinc-300 font-mono">128 GB DDR4 ECC</span></div>
				<div class="flex justify-between"><span class="text-zinc-500">Storage</span><span class="text-zinc-300 font-mono">4 x 1TB SSD (RAID 10)</span></div>
				<div class="flex justify-between"><span class="text-zinc-500">Cost</span><span class="text-zinc-300 font-mono">~$250 used</span></div>
			</div>
			<div class="mt-3 flex flex-wrap gap-1">
				<span class="rounded px-1.5 py-0.5 font-mono text-[9px] text-emerald-400 bg-emerald-400/10">beta</span>
				<span class="rounded px-1.5 py-0.5 font-mono text-[9px] text-zinc-400 bg-zinc-800">Portlama agent</span>
			</div>
		</div>

		<!-- Old Dell Desktop -->
		<div class="rounded-2xl border border-teal-400/20 bg-zinc-900/50 p-5">
			<div class="flex items-center gap-3 mb-3">
				<svg viewBox="0 0 36 36" class="h-9 w-9 shrink-0" aria-hidden="true">
					<rect x="8" y="4" width="20" height="24" rx="3" fill="none" stroke="#2dd4bf" stroke-width="1.3"/>
					<line x1="12" y1="28" x2="24" y2="28" stroke="#2dd4bf" stroke-width="1.3" stroke-linecap="round"/>
					<line x1="8" y1="22" x2="28" y2="22" stroke="#2dd4bf" stroke-width="0.8" opacity="0.4"/>
					<rect x="12" y="8" width="12" height="6" rx="1" fill="none" stroke="#2dd4bf" stroke-width="0.8" opacity="0.5"/>
					<circle cx="24" cy="25" r="1.5" fill="#2dd4bf" opacity="0.5"/>
				</svg>
				<div>
					<h4 class="font-mono text-sm font-semibold text-teal-400">Dell OptiPlex</h4>
					<span class="font-mono text-[10px] text-zinc-500">tower · office closet</span>
				</div>
			</div>
			<div class="space-y-1.5 text-[11px]">
				<div class="flex justify-between"><span class="text-zinc-500">CPU</span><span class="text-zinc-300 font-mono">i7-6700 · 4 cores</span></div>
				<div class="flex justify-between"><span class="text-zinc-500">RAM</span><span class="text-zinc-300 font-mono">64 GB DDR4</span></div>
				<div class="flex justify-between"><span class="text-zinc-500">Storage</span><span class="text-zinc-300 font-mono">2 TB SSD</span></div>
				<div class="flex justify-between"><span class="text-zinc-500">Cost</span><span class="text-zinc-300 font-mono">~$150 used</span></div>
			</div>
			<div class="mt-3 flex flex-wrap gap-1">
				<span class="rounded px-1.5 py-0.5 font-mono text-[9px] text-amber-400 bg-amber-400/10">alpha</span>
				<span class="rounded px-1.5 py-0.5 font-mono text-[9px] text-zinc-400 bg-zinc-800">Portlama agent</span>
				<span class="rounded px-1.5 py-0.5 font-mono text-[9px] text-zinc-400 bg-zinc-800">DB + services</span>
			</div>
		</div>

		<!-- Raspberry Pi cluster -->
		<div class="rounded-2xl border border-rose-400/20 bg-zinc-900/50 p-5">
			<div class="flex items-center gap-3 mb-3">
				<svg viewBox="0 0 36 36" class="h-9 w-9 shrink-0" aria-hidden="true">
					<rect x="4" y="8" width="28" height="20" rx="3" fill="none" stroke="#fb7185" stroke-width="1.3"/>
					<line x1="8" y1="5" x2="8" y2="8" stroke="#fb7185" stroke-width="1" opacity="0.6"/>
					<line x1="12" y1="5" x2="12" y2="8" stroke="#fb7185" stroke-width="1" opacity="0.6"/>
					<line x1="16" y1="5" x2="16" y2="8" stroke="#fb7185" stroke-width="1" opacity="0.6"/>
					<line x1="20" y1="5" x2="20" y2="8" stroke="#fb7185" stroke-width="1" opacity="0.6"/>
					<line x1="24" y1="5" x2="24" y2="8" stroke="#fb7185" stroke-width="1" opacity="0.6"/>
					<line x1="28" y1="5" x2="28" y2="8" stroke="#fb7185" stroke-width="1" opacity="0.6"/>
					<rect x="13" y="13" width="10" height="10" rx="1.5" fill="none" stroke="#fb7185" stroke-width="0.8"/>
					<rect x="29" y="12" width="5" height="8" rx="1" fill="none" stroke="#fb7185" stroke-width="0.8" opacity="0.5"/>
				</svg>
				<div>
					<h4 class="font-mono text-sm font-semibold text-rose-400">Pi Cluster (x3)</h4>
					<span class="font-mono text-[10px] text-zinc-500">Raspberry Pi 5 · office shelf</span>
				</div>
			</div>
			<div class="space-y-1.5 text-[11px]">
				<div class="flex justify-between"><span class="text-zinc-500">Chip</span><span class="text-zinc-300 font-mono">BCM2712 · 4 cores each</span></div>
				<div class="flex justify-between"><span class="text-zinc-500">RAM</span><span class="text-zinc-300 font-mono">8 GB each (24 GB total)</span></div>
				<div class="flex justify-between"><span class="text-zinc-500">Storage</span><span class="text-zinc-300 font-mono">256 GB NVMe each</span></div>
				<div class="flex justify-between"><span class="text-zinc-500">Cost</span><span class="text-zinc-300 font-mono">~$80 each ($240 total)</span></div>
			</div>
			<div class="mt-3 flex flex-wrap gap-1">
				<span class="rounded px-1.5 py-0.5 font-mono text-[9px] text-rose-400 bg-rose-400/10">edge testing</span>
				<span class="rounded px-1.5 py-0.5 font-mono text-[9px] text-zinc-400 bg-zinc-800">ARM builds</span>
				<span class="rounded px-1.5 py-0.5 font-mono text-[9px] text-zinc-400 bg-zinc-800">monitoring</span>
			</div>
		</div>
	</div>

	<!-- Deployment pipeline summary -->
	<div class="mt-4 rounded-xl border border-zinc-800 bg-zinc-950 p-4">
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

