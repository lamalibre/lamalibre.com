<script lang="ts">
	let scrolled = $state(false);
	let mobileOpen = $state(false);

	$effect(() => {
		const onScroll = () => {
			scrolled = window.scrollY > 40;
		};
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	});

	function closeMobile() {
		mobileOpen = false;
	}
</script>

<nav
	class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 {scrolled || mobileOpen
		? 'bg-zinc-950/80 backdrop-blur-lg border-b border-zinc-800/60'
		: 'bg-transparent'}"
>
	<div class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
		<a href="/" class="flex items-center gap-3 group">
			<svg viewBox="0 0 32 32" class="h-7 w-7" aria-hidden="true">
				<circle cx="16" cy="16" r="14" fill="none" stroke="#22d3ee" stroke-width="1.5" opacity="0.4" />
				<circle cx="16" cy="16" r="8" fill="none" stroke="#22d3ee" stroke-width="1" opacity="0.6" />
				<circle cx="16" cy="16" r="3" fill="#22d3ee" opacity="0.9" />
			</svg>
			<span class="font-mono text-lg font-semibold text-zinc-100 tracking-tight group-hover:text-cyan-400 transition-colors"
				>lamalibre</span
			>
		</a>

		<!-- Desktop nav -->
		<div class="hidden items-center gap-6 sm:flex">
			<a href="/#plugins" class="text-sm text-zinc-400 hover:text-zinc-100 transition-colors">Plugins</a>
			<a href="/#architecture" class="text-sm text-zinc-400 hover:text-zinc-100 transition-colors">Architecture</a>
			<a href="/#harmony" class="text-sm text-zinc-400 hover:text-zinc-100 transition-colors">Harmony</a>
			<a
				href="https://lamalibre.github.io/portlama/"
				target="_blank"
				rel="noopener noreferrer"
				class="text-sm text-zinc-400 hover:text-zinc-100 transition-colors">Docs</a
			>
			<a
				href="https://github.com/lamalibre"
				target="_blank"
				rel="noopener noreferrer"
				class="text-zinc-400 hover:text-zinc-100 transition-colors"
				aria-label="GitHub"
			>
				<svg viewBox="0 0 24 24" class="h-5 w-5" fill="currentColor">
					<path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
				</svg>
			</a>
			<a
				href="/#get-started"
				class="rounded-lg border border-cyan-400/30 bg-cyan-400/5 px-4 py-1.5 font-mono text-xs font-medium text-cyan-400 hover:bg-cyan-400/10 transition-colors"
				>Get Started</a
			>
		</div>

		<!-- Mobile hamburger -->
		<button
			class="sm:hidden flex items-center justify-center w-9 h-9 rounded-lg border border-zinc-800 text-zinc-400 hover:text-zinc-100 hover:border-zinc-600 transition-colors"
			aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
			onclick={() => (mobileOpen = !mobileOpen)}
		>
			{#if mobileOpen}
				<svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
					<line x1="6" y1="6" x2="18" y2="18" /><line x1="18" y1="6" x2="6" y2="18" />
				</svg>
			{:else}
				<svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
					<line x1="4" y1="7" x2="20" y2="7" /><line x1="4" y1="12" x2="20" y2="12" /><line x1="4" y1="17" x2="20" y2="17" />
				</svg>
			{/if}
		</button>
	</div>

	<!-- Mobile menu panel -->
	{#if mobileOpen}
		<div class="sm:hidden border-t border-zinc-800/60 bg-zinc-950/95 backdrop-blur-lg px-6 py-5 flex flex-col gap-4">
			<a href="/#plugins" onclick={closeMobile} class="text-sm text-zinc-400 hover:text-zinc-100 transition-colors py-1">Plugins</a>
			<a href="/#architecture" onclick={closeMobile} class="text-sm text-zinc-400 hover:text-zinc-100 transition-colors py-1">Architecture</a>
			<a href="/#harmony" onclick={closeMobile} class="text-sm text-zinc-400 hover:text-zinc-100 transition-colors py-1">Harmony</a>
			<a
				href="https://lamalibre.github.io/portlama/"
				target="_blank"
				rel="noopener noreferrer"
				onclick={closeMobile}
				class="text-sm text-zinc-400 hover:text-zinc-100 transition-colors py-1">Docs</a
			>
			<a
				href="https://github.com/lamalibre"
				target="_blank"
				rel="noopener noreferrer"
				onclick={closeMobile}
				class="text-sm text-zinc-400 hover:text-zinc-100 transition-colors py-1 flex items-center gap-2"
			>
				<svg viewBox="0 0 24 24" class="h-4 w-4" fill="currentColor">
					<path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
				</svg>
				GitHub
			</a>
			<a
				href="/#get-started"
				onclick={closeMobile}
				class="mt-1 rounded-lg border border-cyan-400/30 bg-cyan-400/5 px-4 py-2 font-mono text-xs font-medium text-cyan-400 hover:bg-cyan-400/10 transition-colors text-center"
				>Get Started</a
			>
		</div>
	{/if}
</nav>
