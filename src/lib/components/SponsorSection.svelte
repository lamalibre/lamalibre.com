<script lang="ts">
	import RevealOnScroll from './RevealOnScroll.svelte';
</script>

<section class="relative px-6 py-20">
	<div class="mx-auto max-w-3xl text-center">
		<RevealOnScroll>
			<div class="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-10 sm:p-14">
				<h2 class="font-mono text-2xl font-semibold text-zinc-100 tracking-tight sm:text-3xl">
					Support Lamalibre
				</h2>
				<p class="mt-4 text-base text-zinc-400 leading-relaxed max-w-lg mx-auto">
					Lamalibre is built by two indie developers. Every plugin is open source and
					free for non-commercial use. Sponsorships keep us shipping.
				</p>
				<div class="mt-8 flex flex-wrap items-center justify-center gap-4">
					<a
						href="https://github.com/sponsors/lamalibre"
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex items-center gap-2 rounded-lg border border-cyan-400/30 bg-cyan-400/5 px-6 py-2.5 font-mono text-sm font-medium text-cyan-400 hover:bg-cyan-400/10 transition-colors"
					>
						<svg viewBox="0 0 24 24" class="h-4 w-4" fill="currentColor">
							<path
								d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
							/>
						</svg>
						Sponsor on GitHub
					</a>
					<a
						href="https://github.com/lamalibre"
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex items-center gap-2 rounded-lg border border-zinc-700 px-6 py-2.5 font-mono text-sm font-medium text-zinc-400 hover:text-zinc-200 hover:border-zinc-500 transition-colors"
					>
						<svg viewBox="0 0 24 24" class="h-4 w-4" fill="currentColor">
							<path
								d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
							/>
						</svg>
						Star on GitHub
					</a>
				</div>
			</div>
		</RevealOnScroll>
	</div>
</section>
