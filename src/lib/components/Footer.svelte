<script lang="ts">
	const year = new Date().getFullYear();
</script>

<footer class="border-t border-zinc-800/60 px-6 py-12">
	<div class="mx-auto max-w-5xl">
		<div class="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
			<div class="flex items-center gap-3">
				<svg viewBox="0 0 24 24" class="h-5 w-5" aria-hidden="true">
					<circle cx="12" cy="12" r="10" fill="none" stroke="#22d3ee" stroke-width="1.5" opacity="0.4" />
					<circle cx="12" cy="12" r="3" fill="#22d3ee" opacity="0.7" />
				</svg>
				<span class="font-mono text-sm text-zinc-500">lamalibre</span>
			</div>

			<div class="flex flex-wrap items-center justify-center gap-6">
				<a href="/#plugins" class="text-xs text-zinc-500 hover:text-zinc-300 transition-colors">Plugins</a>
				<a href="/#architecture" class="text-xs text-zinc-500 hover:text-zinc-300 transition-colors">Architecture</a>
				<a href="/#harmony" class="text-xs text-zinc-500 hover:text-zinc-300 transition-colors">Harmony</a>
				<a href="/use-case" class="text-xs text-zinc-500 hover:text-zinc-300 transition-colors">Use Cases</a>
				<a href="/#get-started" class="text-xs text-zinc-500 hover:text-zinc-300 transition-colors">Get Started</a>
				<a
					href="https://lamalibre.github.io/portlama/"
					target="_blank"
					rel="noopener noreferrer"
					class="text-xs text-zinc-500 hover:text-zinc-300 transition-colors">Docs</a
				>
				<a
					href="https://github.com/lamalibre"
					target="_blank"
					rel="noopener noreferrer"
					class="text-zinc-500 hover:text-zinc-300 transition-colors"
					aria-label="GitHub"
				>
					<svg viewBox="0 0 24 24" class="h-4 w-4" fill="currentColor">
						<path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
					</svg>
				</a>
			</div>

			<p class="text-xs text-zinc-600">
				&copy; {year} Code Lama Software
			</p>
		</div>
	</div>
</footer>
