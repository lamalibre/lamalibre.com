<script lang="ts">
	let typed = $state('');
	let showCursor = $state(true);
	let showSubtitle = $state(false);
	const text = 'lamalibre';

	$effect(() => {
		let i = 0;
		const timer = setInterval(() => {
			if (i < text.length) {
				typed = text.slice(0, i + 1);
				i++;
			} else {
				clearInterval(timer);
				setTimeout(() => (showSubtitle = true), 300);
				setTimeout(() => (showCursor = false), 2500);
			}
		}, 90);
		return () => clearInterval(timer);
	});
</script>

<section id="hero" class="relative flex min-h-screen items-center justify-center px-6 pt-20">
	<div class="flex flex-col items-center text-center">
		<!-- Logo -->
		<div class="mb-8 animate-[float_4s_ease-in-out_infinite]">
			<svg viewBox="0 0 80 80" class="h-20 w-20 drop-shadow-[0_0_20px_rgba(34,211,238,0.3)]" aria-hidden="true">
				<circle cx="40" cy="40" r="36" fill="none" stroke="#22d3ee" stroke-width="2" opacity="0.3" />
				<circle cx="40" cy="40" r="24" fill="none" stroke="#22d3ee" stroke-width="1.5" opacity="0.5" />
				<circle cx="40" cy="40" r="8" fill="#22d3ee" opacity="0.8" />
				<line x1="40" y1="4" x2="40" y2="16" stroke="#22d3ee" stroke-width="1" opacity="0.4" />
				<line x1="40" y1="64" x2="40" y2="76" stroke="#22d3ee" stroke-width="1" opacity="0.4" />
				<line x1="4" y1="40" x2="16" y2="40" stroke="#22d3ee" stroke-width="1" opacity="0.4" />
				<line x1="64" y1="40" x2="76" y2="40" stroke="#22d3ee" stroke-width="1" opacity="0.4" />
			</svg>
		</div>

		<!-- Typed title -->
		<h1
			class="font-mono text-5xl font-bold tracking-tight text-zinc-100 sm:text-6xl md:text-7xl lg:text-8xl"
		>
			{typed}{#if showCursor}<span
					class="ml-1 inline-block h-[0.85em] w-[3px] bg-cyan-400 align-text-bottom animate-[blink_1s_step-end_infinite]"
				></span>{/if}
		</h1>

		<!-- Subtitle -->
		<p
			class="mt-5 max-w-xl text-lg text-zinc-400 sm:text-xl transition-all duration-700 ease-out {showSubtitle
				? 'opacity-100 translate-y-0'
				: 'opacity-0 translate-y-4'}"
		>
			A plugin ecosystem for self-hosted infrastructure
		</p>

		<p
			class="mt-2 text-sm text-zinc-600 transition-all duration-700 ease-out delay-200 {showSubtitle
				? 'opacity-100'
				: 'opacity-0'}"
		>
			by Code Lama Software
		</p>

		<!-- CTAs -->
		<div
			class="mt-10 flex flex-wrap items-center justify-center gap-4 transition-all duration-700 ease-out delay-300 {showSubtitle
				? 'opacity-100 translate-y-0'
				: 'opacity-0 translate-y-4'}"
		>
			<a
				href="#get-started"
				class="rounded-lg bg-cyan-400/10 border border-cyan-400/30 px-6 py-2.5 font-mono text-sm font-medium text-cyan-400 hover:bg-cyan-400/20 transition-colors"
			>
				Get Started
			</a>
			<a
				href="#plugins"
				class="rounded-lg border border-zinc-700 px-6 py-2.5 font-mono text-sm font-medium text-zinc-300 hover:border-zinc-500 hover:text-zinc-100 transition-colors"
			>
				Explore Plugins
			</a>
		</div>

		<!-- Scroll indicator -->
		<div
			class="mt-20 transition-all duration-700 delay-500 {showSubtitle
				? 'opacity-60'
				: 'opacity-0'}"
		>
			<div
				class="h-5 w-5 rotate-45 border-b-2 border-r-2 border-zinc-600 animate-[scroll-bounce_2s_ease-in-out_infinite]"
			></div>
		</div>
	</div>
</section>

<style>
	@keyframes scroll-bounce {
		0%,
		100% {
			transform: rotate(45deg) translateY(0);
			opacity: 0.6;
		}
		50% {
			transform: rotate(45deg) translateY(6px);
			opacity: 1;
		}
	}
</style>
