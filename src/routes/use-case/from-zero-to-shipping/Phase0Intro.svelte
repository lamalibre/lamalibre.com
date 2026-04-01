<script lang="ts">
	import { onMount } from 'svelte';

	let mounted = $state(false);

	onMount(() => {
		// Small delay so the parent section-in animation settles first
		const timer = setTimeout(() => {
			mounted = true;
		}, 300);
		return () => clearTimeout(timer);
	});

	const manifestRows = [
		{ key: 'product', value: 'AI-powered SaaS' },
		{ key: 'clients', value: 'macOS + Windows' },
		{ key: 'oss_libs', value: '2 public dependencies' },
		{ key: 'side_work', value: 'investor favors' },
		{ key: 'training', value: 'on-prem GPU pipeline' },
		{ key: 'budget', value: 'secondhand hardware' }
	];
</script>

<!-- ── MEET NOVACRAFT — CINEMATIC OPENER ── -->
<div class="flex flex-col items-center text-center max-w-2xl mx-auto px-4">
	<!-- Company wordmark -->
	<div class="mb-6 intro-fade" class:intro-visible={mounted} style="--delay: 0ms; --dur: 1s">
		<span
			class="font-mono text-[10px] font-medium uppercase tracking-[0.3em] text-fuchsia-400/70"
		>
			a four-person startup
		</span>
	</div>

	<h2
		class="font-mono text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl lg:text-6xl mb-6 intro-fade"
		class:intro-visible={mounted}
		style="--delay: 250ms; --dur: 1.1s"
	>
		Nova<span class="intro-craft">Craft</span>
	</h2>

	<!-- The hook — one punchy line -->
	<p
		class="font-mono text-lg text-zinc-400 sm:text-xl leading-relaxed mb-10 intro-fade"
		class:intro-visible={mounted}
		style="--delay: 650ms"
	>
		Five projects. Four people. Forty-one dollars a month.
	</p>

	<!-- What they're juggling — styled as a minimal terminal manifest -->
	<div
		class="w-full rounded-xl border border-zinc-800/60 bg-zinc-900/30 backdrop-blur-sm px-5 py-4 sm:px-8 sm:py-5 intro-fade"
		class:intro-visible={mounted}
		style="--delay: 1100ms"
	>
		<div class="font-mono text-xs text-zinc-500 text-left mb-3 flex items-center gap-2">
			<span class="intro-dot" class:intro-dot-on={mounted}></span>
			<span>manifest.yml</span>
			<span class="intro-cursor">_</span>
		</div>
		<div class="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-left font-mono text-sm">
			{#each manifestRows as row, i}
				<div
					class="flex items-baseline gap-2 intro-row"
					class:intro-row-visible={mounted}
					style="--row-delay: {1400 + i * 200}ms"
				>
					<span class="text-cyan-400/60">{row.key}:</span>
					<span class="text-zinc-300">{row.value}</span>
				</div>
			{/each}
		</div>
	</div>

	<!-- Closing tension line -->
	<p
		class="mt-8 text-sm text-zinc-500 leading-relaxed max-w-lg intro-fade"
		class:intro-visible={mounted}
		style="--delay: 2800ms"
	>
		They have everything they need to build something great — except the infrastructure to
		hold it all together.
	</p>
</div>

<style>
	/* ── Staggered fade-up entrance ── */
	.intro-fade {
		opacity: 0;
		transform: translateY(20px);
		transition:
			opacity var(--dur, 1s) cubic-bezier(0.16, 1, 0.3, 1),
			transform var(--dur, 1s) cubic-bezier(0.16, 1, 0.3, 1);
		transition-delay: var(--delay, 0ms);
	}

	.intro-visible {
		opacity: 1;
		transform: translateY(0);
	}

	/* ── Manifest rows slide in from left ── */
	.intro-row {
		opacity: 0;
		transform: translateX(-14px);
		transition:
			opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1),
			transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
		transition-delay: var(--row-delay, 0ms);
	}

	.intro-row-visible {
		opacity: 1;
		transform: translateX(0);
	}

	/* ── Manifest status dot ── */
	.intro-dot {
		display: inline-block;
		height: 6px;
		width: 6px;
		border-radius: 9999px;
		background: rgba(34, 211, 238, 0);
		transition: background 0.8s ease;
		transition-delay: 1200ms;
	}

	.intro-dot-on {
		background: rgba(34, 211, 238, 0.5);
		box-shadow: 0 0 6px rgba(34, 211, 238, 0.3);
	}

	/* ── Blinking cursor after filename ── */
	.intro-cursor {
		animation: cursor-blink 1.2s steps(1) 2.8s infinite;
		opacity: 0;
		color: var(--color-cyan-400);
	}

	@keyframes cursor-blink {
		0%, 100% {
			opacity: 1;
		}
		50% {
			opacity: 0;
		}
	}

	/* ── Cyan glow on "Craft" ── */
	.intro-craft {
		color: var(--color-cyan-400);
		text-shadow: 0 0 0 transparent;
		animation: craft-glow 4s ease-in-out 1.2s forwards;
	}

	@keyframes craft-glow {
		0% {
			text-shadow: 0 0 0 transparent;
		}
		40% {
			text-shadow:
				0 0 20px rgba(34, 211, 238, 0.3),
				0 0 40px rgba(34, 211, 238, 0.1);
		}
		100% {
			text-shadow:
				0 0 10px rgba(34, 211, 238, 0.15),
				0 0 30px rgba(34, 211, 238, 0.05);
		}
	}
</style>
