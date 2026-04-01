<script lang="ts">
	import ParticleCanvas from '$lib/components/ParticleCanvas.svelte';
	import Nav from '$lib/components/Nav.svelte';
	import Phase0Inventory from './Phase0Inventory.svelte';
	import DiagramPanel from './DiagramPanel.svelte';
	import StepInfo from './StepInfo.svelte';
	import TerminalPanel from './TerminalPanel.svelte';

	import { steps } from './steps';
	import { pluginColorMap } from './types';
	import type { DiagramTab } from './types';

	// ── State ──────────────────────────────────────────────
	// -1 = landing, 0 = phase 0 (sub-stepped), 1..11 = phases 1–11
	let currentStep = $state(-1);
	let phase0SubStep = $state(0);
	const phase0SectionCount = 6;
	const phase0Labels = ['Meet NovaCraft', 'The Team', 'Scopes & Access', 'Hardware', 'Topology', 'Budget & Next'];

	let isTyping = $state(false);
	let showDiagram = $state(true);
	let diagramTab = $state<DiagramTab>('infra');
	let autoPlay = $state(true);
	let autoPlayTimer = $state<ReturnType<typeof setTimeout> | null>(null);

	// ── Presentation mode ──────────────────────────────────
	let isPresenting = $state(false);
	let useNativeFullscreen = $state(false);
	let presentationEl = $state<HTMLElement | null>(null);
	let keyboardHintVisible = $state(true);

	// ── Derived state ──────────────────────────────────────
	let currentStepData = $derived(currentStep >= 1 ? steps[currentStep] : undefined);
	let isLanding = $derived(currentStep === -1);
	let isPhase0 = $derived(currentStep === 0);
	let isPhases = $derived(currentStep >= 1);

	// Unified progress across entire walkthrough: Phase 0 (7 sub-steps) + Phases 1–11 (11 steps) = 18 total
	const totalSteps = phase0SectionCount + (steps.length - 1); // 7 + 11 = 18
	let totalProgress = $derived(() => {
		if (isPhase0) return ((phase0SubStep + 1) / totalSteps) * 100;
		if (isPhases) return ((phase0SectionCount + currentStep) / totalSteps) * 100;
		return 0;
	});

	// ── Terminal typing animation ──────────────────────────
	let displayedTerminal = $state<string[]>([]);
	let typingLineIndex = $state(0);
	let typingCharIndex = $state(0);

	$effect(() => {
		if (currentStep < 1) return;

		const step = steps[currentStep];
		const stepTerminal = step?.terminal;
		if (!stepTerminal) return;

		displayedTerminal = [];
		typingLineIndex = 0;
		typingCharIndex = 0;
		isTyping = stepTerminal.length > 0;

		const switches = step.tabSwitches;
		if (switches && switches.length > 0 && switches[0]?.atLine === 0) {
			diagramTab = switches[0].tab;
		}

		if (stepTerminal.length === 0) return;

		const interval = setInterval(() => {
			if (typingLineIndex >= stepTerminal.length) {
				clearInterval(interval);
				isTyping = false;
				return;
			}

			const currentLine = stepTerminal[typingLineIndex] ?? '';
			const isCommand = currentLine.startsWith('$');
			const speed = isCommand ? 1 : 3;

			typingCharIndex += speed;

			if (typingCharIndex >= currentLine.length) {
				displayedTerminal = [...displayedTerminal.slice(0, typingLineIndex), currentLine];
				typingLineIndex++;
				typingCharIndex = 0;

				if (switches) {
					const sw = switches.find((s) => s.atLine === typingLineIndex);
					if (sw) {
						diagramTab = sw.tab;
					}
				}
			} else {
				const partial = currentLine.slice(0, typingCharIndex);
				displayedTerminal = [...displayedTerminal.slice(0, typingLineIndex), partial];
			}
		}, 18);

		return () => clearInterval(interval);
	});

	// ── Auto-play (covers Phase 0 sub-steps + Phases 1–11) ──
	$effect(() => {
		if (!autoPlay || isLanding) return;
		if (isPhases && isTyping) return;

		// Read reactive values synchronously so Svelte tracks them as dependencies
		const step = currentStep;
		const sub = phase0SubStep;
		const inPhase0 = isPhase0;
		const delay = inPhase0 ? 6000 : 3000;

		autoPlayTimer = setTimeout(() => {
			if (inPhase0) {
				if (sub < phase0SectionCount - 1) {
					phase0SubStep = sub + 1;
				} else {
					currentStep = 1;
				}
			} else if (step < steps.length - 1) {
				currentStep = step + 1;
			} else {
				autoPlay = false;
			}
		}, delay);

		return () => {
			if (autoPlayTimer) clearTimeout(autoPlayTimer);
		};
	});

	// ── Fullscreen detection (only when using native fullscreen) ──
	$effect(() => {
		if (!isPresenting || !useNativeFullscreen) return;

		function onFullscreenChange() {
			if (!document.fullscreenElement && isPresenting) {
				// User exited fullscreen via browser — exit presentation
				exitPresentation();
			}
		}
		document.addEventListener('fullscreenchange', onFullscreenChange);
		return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
	});

	// ── Hide keyboard hint after first interaction ─────────
	$effect(() => {
		if (!isPresenting) return;

		const timer = setTimeout(() => {
			keyboardHintVisible = false;
		}, 6000);
		return () => clearTimeout(timer);
	});

	// ── Navigation ─────────────────────────────────────────
	function enterPresentation(fullscreen: boolean) {
		isPresenting = true;
		useNativeFullscreen = fullscreen;
		keyboardHintVisible = true;
		if (fullscreen) {
			requestAnimationFrame(() => {
				presentationEl?.requestFullscreen?.().catch(() => {
					// Fullscreen denied — overlay still works
					useNativeFullscreen = false;
				});
			});
		}
	}

	function exitPresentation() {
		autoPlay = false;
		isPresenting = false;
		currentStep = -1;
		if (document.fullscreenElement) {
			document.exitFullscreen().catch(() => {});
		}
		useNativeFullscreen = false;
	}

	function startJourney(fullscreen: boolean) {
		currentStep = 0;
		phase0SubStep = 0;
		enterPresentation(fullscreen);
	}

	function goNext() {
		autoPlay = false;
		keyboardHintVisible = false;
		if (isPhase0) {
			if (phase0SubStep < phase0SectionCount - 1) {
				phase0SubStep++;
			} else {
				// Phase 0 done → Phase 1
				currentStep = 1;
			}
		} else if (currentStep < steps.length - 1) {
			currentStep++;
		}
	}

	function goPrev() {
		autoPlay = false;
		keyboardHintVisible = false;
		if (isPhase0) {
			if (phase0SubStep > 0) {
				phase0SubStep--;
			} else {
				// Phase 0 step 0 → exit presentation
				exitPresentation();
			}
		} else if (currentStep > 1) {
			currentStep--;
		} else if (currentStep === 1) {
			// Back to phase 0 last section
			currentStep = 0;
			phase0SubStep = phase0SectionCount - 1;
		}
	}

	function goToPhase(step: number) {
		autoPlay = false;
		if (step >= 1 && step < steps.length) {
			currentStep = step;
		}
	}

	function skipTyping() {
		const step = steps[currentStep];
		if (step?.terminal) {
			displayedTerminal = [...step.terminal];
			typingLineIndex = step.terminal.length;
			isTyping = false;
			if (step.tabSwitches && step.tabSwitches.length > 0) {
				diagramTab = step.tabSwitches[step.tabSwitches.length - 1]!.tab;
			}
		}
	}

	function handleKeydown(e: KeyboardEvent) {
		if (!isPresenting) return;
		// Don't capture if user is typing in an input
		if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

		switch (e.key) {
			case 'ArrowRight':
			case ' ':
				e.preventDefault();
				if (atEnd) return;
				goNext();
				break;
			case 'ArrowLeft':
				e.preventDefault();
				goPrev();
				break;
			case 'Escape':
				e.preventDefault();
				exitPresentation();
				break;
		}
	}

	let atEnd = $derived(isPhases && currentStep >= steps.length - 1);
	let prevDisabled = $derived(isLanding);
</script>

<svelte:window onkeydown={handleKeydown} />

<svelte:head>
	<title>From Zero to Shipping — Lamalibre Use Case</title>
	<link rel="canonical" href="https://lamalibre.com/use-case/from-zero-to-shipping" />
	<meta
		name="description"
		content="Watch a 4-person AI startup set up their entire self-hosted infrastructure step by step. From domain registration to overnight AI builds, GPU pooling, and isolated workstreams — all on a ~$41/month homelab."
	/>
	<meta property="og:title" content="From Zero to Shipping — Lamalibre Use Case" />
	<meta
		property="og:description"
		content="A startup sets up Portlama, Sync, Herd, Shell, and Caravana from scratch. Three isolated workstreams, six people, ~$41/month."
	/>
	<meta property="og:type" content="article" />
	<meta property="og:url" content="https://lamalibre.com/use-case/from-zero-to-shipping" />
	<meta property="og:image" content="https://lamalibre.com/og-image.png" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<!-- ═══════════════════════════════════════════════════════
     LANDING PAGE (normal layout)
     ═══════════════════════════════════════════════════════ -->
{#if !isPresenting}
<ParticleCanvas />
<Nav />

<main class="relative z-10 pt-16">
	<section class="relative px-4 py-16 sm:px-6 sm:py-28">
		<div class="mx-auto max-w-7xl">
			<!-- Hero -->
			<div class="mb-8 text-center">
				<div class="flex flex-wrap items-center justify-center gap-3 mb-4">
					{#each ['Portlama', 'Sync', 'Herd', 'Caravana', 'Shell'] as plugin}
						<span
							class="rounded-md px-2 py-0.5 font-mono text-[10px] font-medium"
							style="color: {pluginColorMap[plugin]}; background: {pluginColorMap[plugin]}15"
						>{plugin}</span>
					{/each}
				</div>
				<h1 class="font-mono text-2xl font-semibold text-zinc-100 tracking-tight sm:text-4xl">
					From Zero to Shipping
				</h1>
				<p class="mt-3 max-w-2xl mx-auto text-base text-zinc-400 leading-relaxed sm:text-lg">
					Watch a 4-person AI startup set up their entire infrastructure from scratch.
					Domain registration to overnight AI builds. Three isolated workstreams on a ~$41/month homelab.
				</p>
			</div>

			<!-- Landing content -->
			<div class="landing-content">
				<!-- Terminal preview -->
				<div class="rounded-xl border border-zinc-800 bg-zinc-950 p-4 mb-10 max-w-2xl mx-auto">
					<div class="flex items-center gap-2 mb-3">
						<div class="h-2.5 w-2.5 rounded-full bg-red-400/40"></div>
						<div class="h-2.5 w-2.5 rounded-full bg-amber-400/40"></div>
						<div class="h-2.5 w-2.5 rounded-full bg-emerald-400/40"></div>
						<span class="ml-2 font-mono text-[10px] text-zinc-600">novacraft-setup</span>
					</div>
					<div class="font-mono text-xs leading-relaxed space-y-1">
						<div class="text-zinc-500">$ npx create-portlama@latest</div>
						<div class="text-cyan-400/60">&nbsp;&nbsp;Portlama running on hub.novacraft.dev:443</div>
						<div class="text-zinc-500">$ npx create-herd@latest</div>
						<div class="text-amber-400/60">&nbsp;&nbsp;Pool: 6 models, 2 GPU nodes</div>
						<div class="text-zinc-500">$ npx create-sync@latest</div>
						<div class="text-violet-400/60">&nbsp;&nbsp;3 scope trees, zero cross-contamination</div>
						<div class="text-zinc-600 landing-blink">_</div>
					</div>
				</div>

				<!-- CTA -->
				<div class="flex flex-col items-center gap-5">
					<div class="flex flex-col sm:flex-row items-center gap-3">
						<button
							class="landing-cta group relative rounded-xl border border-fuchsia-400/30 bg-fuchsia-400/5 px-8 py-4 font-mono text-base font-medium text-fuchsia-400 hover:bg-fuchsia-400/10 hover:border-fuchsia-400/50 transition-all cursor-pointer"
							onclick={() => startJourney(true)}
						>
							<span class="landing-glow absolute inset-0 rounded-xl bg-fuchsia-400/5 blur-xl transition-opacity opacity-0 group-hover:opacity-100"></span>
							<span class="relative flex items-center gap-3">
								<svg viewBox="0 0 24 24" class="h-4.5 w-4.5" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
									<path d="M8 3H5a2 2 0 00-2 2v3m18 0V5a2 2 0 00-2-2h-3m0 18h3a2 2 0 002-2v-3M3 16v3a2 2 0 002 2h3"/>
								</svg>
								Fullscreen
							</span>
						</button>
						<button
							class="group relative rounded-xl border border-cyan-400/30 bg-cyan-400/5 px-8 py-4 font-mono text-base font-medium text-cyan-400 hover:bg-cyan-400/10 hover:border-cyan-400/50 transition-all cursor-pointer"
							onclick={() => startJourney(false)}
						>
							<span class="relative flex items-center gap-3">
								<svg viewBox="0 0 24 24" class="h-4.5 w-4.5" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
									<rect x="2" y="3" width="20" height="14" rx="2"/>
									<line x1="8" y1="21" x2="16" y2="21"/>
									<line x1="12" y1="17" x2="12" y2="21"/>
								</svg>
								Windowed
							</span>
						</button>
					</div>
					<p class="text-xs text-zinc-600 font-mono">12 phases — takes about 10 minutes — keyboard enabled</p>
				</div>
			</div>

			<!-- Back to use cases -->
			<div class="mt-16 text-center">
				<a
					href="/use-case"
					class="rounded-lg border border-zinc-700 px-6 py-2.5 font-mono text-sm font-medium text-zinc-400 hover:text-zinc-200 hover:border-zinc-500 transition-colors"
				>
					&larr; All Use Cases
				</a>
			</div>
		</div>
	</section>
</main>
{/if}

<!-- ═══════════════════════════════════════════════════════
     PRESENTATION MODE (fullscreen overlay)
     ═══════════════════════════════════════════════════════ -->
{#if isPresenting}
<div
	bind:this={presentationEl}
	class="presentation-overlay"
>
	<!-- Animated background -->
	<ParticleCanvas />

	<!-- ── Top bar with progress border ── -->
	<header class="shrink-0 relative z-10 bg-zinc-950/80 backdrop-blur-sm">
		<div class="flex items-center justify-between px-4 py-3 sm:px-6">
			<div class="flex items-center gap-3">
				<button
					class="flex items-center gap-2 rounded-lg px-3 py-1.5 font-mono text-xs text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/50 transition-colors cursor-pointer"
					onclick={exitPresentation}
				>
					<svg viewBox="0 0 24 24" class="h-3.5 w-3.5" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
						<path d="M19 12H5M12 19l-7-7 7-7" />
					</svg>
					Exit
				</button>
				<div class="h-4 w-px bg-zinc-800"></div>
				<span class="font-mono text-xs text-zinc-600">From Zero to Shipping</span>
				{#if isPhase0}
					<div class="h-4 w-px bg-zinc-800"></div>
					<span class="font-mono text-xs text-fuchsia-400/70">Phase 0 — {phase0Labels[phase0SubStep]}</span>
				{:else if isPhases}
					<div class="h-4 w-px bg-zinc-800"></div>
					<span class="font-mono text-xs text-cyan-400/70">{currentStepData?.phase}: {currentStepData?.title}</span>
				{/if}
			</div>
			<div class="flex items-center">
				{#if isPhase0}
					<span class="font-mono text-[10px] text-zinc-600">{phase0SubStep + 1} / {phase0SectionCount}</span>
				{:else if isPhases}
					<span class="font-mono text-[10px] text-zinc-600">{currentStep} / {steps.length - 1}</span>
				{/if}
			</div>
		</div>
		<!-- Progress bar as bottom border -->
		<div class="h-0.5 w-full bg-zinc-800/50">
			<div
				class="h-full transition-all duration-500 ease-out {isPhase0 ? 'bg-fuchsia-400/60' : 'bg-cyan-400/60'}"
				style="width: {totalProgress()}%"
			></div>
		</div>
	</header>

	<!-- ── Content area ── -->
	<div class="presentation-content relative z-10 flex-1 overflow-y-auto px-4 py-6 sm:px-6 sm:py-8">
		<div class="presentation-center mx-auto max-w-7xl">
			<!-- ═══ PHASE 0: Sub-stepped sections ═══ -->
			{#if isPhase0}
			<Phase0Inventory bind:subStep={phase0SubStep} />

			<!-- ═══ PHASES 1–11: Info + Terminal top, Diagram bottom ═══ -->
			{:else if isPhases}
			<div class="flex flex-col gap-6">
				<!-- Top row: step info left, terminal right -->
				<div class="grid gap-6 lg:grid-cols-2">
					<div class="flex flex-col gap-4">
						{#if currentStepData}
							<StepInfo step={currentStepData} />
						{/if}

						{#if currentStepData?.detail}
							<div class="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-4 sm:p-6">
								<h3 class="font-mono text-xs font-medium text-zinc-400 uppercase tracking-wider mb-3">What's happening</h3>
								<p class="text-sm text-zinc-400 leading-relaxed">{currentStepData.detail}</p>
							</div>
						{/if}
					</div>

					<TerminalPanel
						lines={displayedTerminal}
						{isTyping}
						onskip={skipTyping}
					/>
				</div>

				<!-- Bottom: full-width diagram -->
				<DiagramPanel {currentStep} bind:diagramTab bind:showDiagram />
			</div>
			{/if}
		</div>
	</div>

	<!-- ── Bottom bar (hidden by default, revealed on hover) ── -->
	<footer class="pres-footer shrink-0 relative z-10 px-4 py-3 sm:px-6">
		<div class="pres-footer-inner mx-auto max-w-7xl flex items-center justify-between">
			<button
				class="font-mono text-xs text-zinc-600 hover:text-zinc-300 transition-colors cursor-pointer"
				onclick={goPrev}
			>
				&larr; {isPhase0 && phase0SubStep === 0 ? 'Exit' : 'Previous'}
			</button>

			<div class="flex items-center gap-6">
				<button
					class="font-mono text-xs transition-colors cursor-pointer {autoPlay
						? 'text-cyan-400 hover:text-cyan-300'
						: 'text-zinc-600 hover:text-zinc-300'}"
					onclick={() => {
						autoPlay = !autoPlay;
						if (autoPlay && atEnd) {
							currentStep = 0;
							phase0SubStep = 0;
						}
					}}
				>
					{autoPlay ? 'Pause' : 'Auto-play'}
				</button>
				<span class="hidden sm:inline font-mono text-[10px] text-zinc-700">
					&larr; &rarr; navigate &middot; space next &middot; esc exit
				</span>
			</div>

			{#if atEnd}
				<button
					class="font-mono text-xs text-fuchsia-400 hover:text-fuchsia-300 transition-colors cursor-pointer"
					onclick={exitPresentation}
				>
					Finish
				</button>
			{:else}
				<button
					class="font-mono text-xs text-zinc-600 hover:text-zinc-300 transition-colors cursor-pointer"
					onclick={goNext}
				>
					Next &rarr;
				</button>
			{/if}
		</div>
	</footer>
</div>
{/if}

<style>
	@keyframes fade-in {
		from { opacity: 0; transform: translateY(6px); }
		to { opacity: 1; transform: translateY(0); }
	}
	:global(.animate-fade-in) {
		animation: fade-in 0.5s ease-out;
	}
	.landing-content {
		animation: landing-enter 0.6s ease-out;
	}
	@keyframes landing-enter {
		from { opacity: 0; transform: translateY(12px); }
		to { opacity: 1; transform: translateY(0); }
	}
	@keyframes blink {
		0%, 100% { opacity: 1; }
		50% { opacity: 0; }
	}
	.landing-blink {
		animation: blink 1s step-end infinite;
	}
	.landing-cta {
		box-shadow: 0 0 0 0 rgba(232, 121, 249, 0);
		transition: box-shadow 0.3s ease, background-color 0.2s ease, border-color 0.2s ease;
	}
	.landing-cta:hover {
		box-shadow: 0 0 30px -5px rgba(232, 121, 249, 0.15);
	}
	.presentation-overlay {
		position: fixed;
		inset: 0;
		z-index: 50;
		display: flex;
		flex-direction: column;
		background-color: #09090b;
		animation: presentation-enter 0.3s ease-out;
	}
	@keyframes presentation-enter {
		from { opacity: 0; }
		to { opacity: 1; }
	}
	/* When in native fullscreen, ensure the overlay fills it */
	.presentation-overlay:fullscreen {
		width: 100%;
		height: 100%;
	}
	/* Content area: scrollable with vertical centering when content fits */
	.presentation-content {
		display: flex;
		flex-direction: column;
	}
	.presentation-center {
		flex: 1;
		display: flex;
		flex-direction: column;
		justify-content: center;
	}
	/* Footer: hidden at start, slides up on hover */
	.pres-footer {
		overflow: hidden;
	}
	.pres-footer-inner {
		opacity: 0;
		transform: translateY(8px);
		transition: opacity 0.4s ease, transform 0.4s ease;
	}
	.pres-footer:hover .pres-footer-inner {
		opacity: 1;
		transform: translateY(0);
	}
</style>
