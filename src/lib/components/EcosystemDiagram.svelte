<script lang="ts">
	import RevealOnScroll from './RevealOnScroll.svelte';
	import { pluginColorMap } from '$lib/data/plugins';

	let visible = $state(false);
	let el: HTMLElement;

	$effect(() => {
		if (!el) return;
		const observer = new IntersectionObserver(
			(entries) => {
				if (entries[0]?.isIntersecting) {
					visible = true;
					observer.disconnect();
				}
			},
			{ threshold: 0.2 }
		);
		observer.observe(el);
		return () => observer.disconnect();
	});

	const orbitPlugins = [
		{ name: 'Shell', sub: 'Terminal', color: pluginColorMap['emerald']!, cx: 300, cy: 115 },
		{ name: 'Sync', sub: 'Files', color: pluginColorMap['violet']!, cx: 460, cy: 130 },
		{ name: 'Herd', sub: 'AI Pool', color: pluginColorMap['amber']!, cx: 510, cy: 255 },
		{ name: 'Gate', sub: 'VPN', color: pluginColorMap['rose']!, cx: 460, cy: 460 },
		{ name: 'Caravana', sub: 'Auto-Dev', color: pluginColorMap['orange']!, cx: 300, cy: 480 },
		{ name: 'Uyarlama', sub: 'ML Train', color: pluginColorMap['pink']!, cx: 140, cy: 460 },
		{ name: 'Nerd', sub: 'Analysis', color: pluginColorMap['teal']!, cx: 90, cy: 255 },
		{ name: 'Shepherd', sub: 'Orchestr.', color: pluginColorMap['sky']!, cx: 140, cy: 130 }
	];
</script>

<section class="relative px-6 py-28" bind:this={el}>
	<div class="mx-auto max-w-5xl">
		<RevealOnScroll>
			<div class="text-center">
				<h2 class="font-mono text-3xl font-semibold text-zinc-100 tracking-tight sm:text-4xl">
					The Complete Picture
				</h2>
			</div>
		</RevealOnScroll>

		<RevealOnScroll delay={200}>
			<div class="mt-10 flex justify-center">
				<svg viewBox="0 0 600 600" class="w-full max-w-lg">
					<!-- Central Portlama -->
					<circle cx="300" cy="300" r="55" fill="#18181b" stroke="#22d3ee" stroke-width="2.5" />
					<text
						x="300"
						y="295"
						text-anchor="middle"
						fill="#22d3ee"
						font-family="'JetBrains Mono', monospace"
						font-size="14"
						font-weight="600">Portlama</text
					>
					<text x="300" y="314" text-anchor="middle" fill="#a1a1aa" font-family="Inter, sans-serif" font-size="10"
						>Core</text
					>

					<!-- Plugins orbit -->
					{#each orbitPlugins as p, i}
						<g
							class="transition-all duration-600"
							style="opacity: {visible ? 1 : 0}; transition-delay: {i * 120 + 300}ms"
						>
							<line x1="300" y1="300" x2={p.cx} y2={p.cy} stroke={p.color} stroke-width="1" opacity="0.15" />
							<circle cx={p.cx} cy={p.cy} r="35" fill="#18181b" stroke={p.color} stroke-width="2" />
							<text
								x={p.cx}
								y={p.cy - 2}
								text-anchor="middle"
								fill={p.color}
								font-family="'JetBrains Mono', monospace"
								font-size="11"
								font-weight="500">{p.name}</text
							>
							<text
								x={p.cx}
								y={p.cy + 12}
								text-anchor="middle"
								fill="#a1a1aa"
								font-family="Inter, sans-serif"
								font-size="8">{p.sub}</text
							>
						</g>
					{/each}

					<!-- Pulse -->
					<circle
						cx="300"
						cy="300"
						r="55"
						fill="none"
						stroke="#22d3ee"
						stroke-width="1"
						opacity="0"
						style="animation: pulse-expand 4s ease-out infinite"
					/>
					<circle
						cx="300"
						cy="300"
						r="55"
						fill="none"
						stroke="#22d3ee"
						stroke-width="1"
						opacity="0"
						style="animation: pulse-expand 4s ease-out infinite 2s"
					/>
				</svg>
			</div>
		</RevealOnScroll>

		<RevealOnScroll delay={400}>
			<p class="mt-6 text-center font-mono text-xl font-semibold text-zinc-200">
				Open source. Self-hosted. Yours.
			</p>
			<p class="mt-2 text-center text-sm text-zinc-600">PolyForm Noncommercial 1.0.0</p>
		</RevealOnScroll>
	</div>
</section>
