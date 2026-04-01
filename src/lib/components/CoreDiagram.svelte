<script lang="ts">
	import RevealOnScroll from './RevealOnScroll.svelte';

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
			{ threshold: 0.3 }
		);
		observer.observe(el);
		return () => observer.disconnect();
	});

	const features = [
		{ label: 'mTLS Auth', cx: 300, cy: 55 },
		{ label: 'Plugin Registry', cx: 460, cy: 110 },
		{ label: 'Admin Panel', cx: 460, cy: 295 },
		{ label: 'WebSocket', cx: 140, cy: 295 },
		{ label: 'Tunnels', cx: 140, cy: 110 }
	];

	const featureLines: Array<{ x1: number; y1: number; x2: number; y2: number }> = [
		{ x1: 300, y1: 150, x2: 300, y2: 70 },
		{ x1: 345, y1: 175, x2: 440, y2: 120 },
		{ x1: 345, y1: 225, x2: 440, y2: 280 },
		{ x1: 255, y1: 225, x2: 160, y2: 280 },
		{ x1: 255, y1: 175, x2: 160, y2: 120 }
	];
</script>

<section class="relative px-6 py-28" bind:this={el}>
	<div class="mx-auto max-w-5xl">
		<RevealOnScroll>
			<h2 class="font-mono text-3xl font-semibold text-zinc-100 tracking-tight sm:text-4xl">
				Portlama <span class="font-normal text-cyan-400">— The Foundation</span>
			</h2>
		</RevealOnScroll>

		<RevealOnScroll delay={120}>
			<p class="mt-4 max-w-2xl text-lg text-zinc-400 leading-relaxed">
				A self-hosted secure tunneling platform. One command to set up. mTLS everywhere. A plugin
				registry. An admin panel. The base everything else plugs into.
			</p>
		</RevealOnScroll>

		<RevealOnScroll delay={240}>
			<div class="mt-10 flex justify-center">
				<svg viewBox="0 0 600 400" class="w-full max-w-xl">
					<!-- Central node -->
					<circle cx="300" cy="200" r="50" fill="#18181b" stroke="#22d3ee" stroke-width="2.5" />
					<text
						x="300"
						y="195"
						text-anchor="middle"
						fill="#22d3ee"
						font-family="'JetBrains Mono', monospace"
						font-size="13"
						font-weight="600">Portlama</text
					>
					<text
						x="300"
						y="212"
						text-anchor="middle"
						fill="#a1a1aa"
						font-family="Inter, sans-serif"
						font-size="9">Secure Tunneling</text
					>

					<!-- Feature nodes -->
					{#each features as feat, i}
						{@const line = featureLines[i]!}
						<g
							class="transition-opacity duration-500"
							style="opacity: {visible ? 1 : 0}; transition-delay: {i * 180 + 300}ms"
						>
							<line
								x1={line.x1}
								y1={line.y1}
								x2={line.x2}
								y2={line.y2}
								stroke="#22d3ee"
								stroke-width="1"
								opacity="0.3"
								stroke-dasharray="4"
							/>
							<circle cx={feat.cx} cy={feat.cy} r="28" fill="#18181b" stroke="#22d3ee" stroke-width="1.5" opacity="0.7" />
							<text
								x={feat.cx}
								y={feat.cy + 4}
								text-anchor="middle"
								fill="#e4e4e7"
								font-family="Inter, sans-serif"
								font-size="9">{feat.label}</text
							>
						</g>
					{/each}

					<!-- Pulse rings -->
					<circle
						cx="300"
						cy="200"
						r="50"
						fill="none"
						stroke="#22d3ee"
						stroke-width="1"
						opacity="0"
						style="animation: pulse-expand 3s ease-out infinite"
					/>
					<circle
						cx="300"
						cy="200"
						r="50"
						fill="none"
						stroke="#22d3ee"
						stroke-width="1"
						opacity="0"
						style="animation: pulse-expand 3s ease-out infinite 1.5s"
					/>
				</svg>
			</div>
		</RevealOnScroll>
	</div>
</section>
