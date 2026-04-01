<script lang="ts">
	import ParticleCanvas from '$lib/components/ParticleCanvas.svelte';
	import Nav from '$lib/components/Nav.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import Overview from '$lib/components/Overview.svelte';
	import CoreDiagram from '$lib/components/CoreDiagram.svelte';
	import PluginSection from '$lib/components/PluginSection.svelte';
	import ArchitectureSection from '$lib/components/ArchitectureSection.svelte';
	import HarmonySection from '$lib/components/HarmonySection.svelte';
	import RevealOnScroll from '$lib/components/RevealOnScroll.svelte';
	import GetStarted from '$lib/components/GetStarted.svelte';
	import EcosystemDiagram from '$lib/components/EcosystemDiagram.svelte';
	import SponsorSection from '$lib/components/SponsorSection.svelte';
	import Footer from '$lib/components/Footer.svelte';
</script>

<svelte:head>
	<title>Lamalibre — A Plugin Ecosystem for Self-Hosted Infrastructure</title>
	<link rel="canonical" href="https://lamalibre.com" />
	<meta
		name="description"
		content="Lamalibre is a plugin ecosystem built around Portlama, a self-hosted secure tunneling platform. Each plugin solves a specific infrastructure problem. Together, they form a harmonious system."
	/>

	<!-- Open Graph -->
	<meta property="og:title" content="Lamalibre — Self-Hosted Infrastructure Plugins" />
	<meta
		property="og:description"
		content="A plugin ecosystem for self-hosted infrastructure. Secure tunneling, file sync, AI pooling, autonomous development, and more."
	/>
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://lamalibre.com" />
	<meta property="og:image" content="https://lamalibre.com/og-image.png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:site_name" content="Lamalibre" />

	<!-- Twitter -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="Lamalibre — Self-Hosted Infrastructure Plugins" />
	<meta
		name="twitter:description"
		content="A plugin ecosystem for self-hosted infrastructure. Secure tunneling, file sync, AI pooling, autonomous development, and more."
	/>
	<meta name="twitter:image" content="https://lamalibre.com/og-image.png" />

	<!-- Structured Data -->
	{@html `<script type="application/ld+json">${JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'SoftwareApplication',
		name: 'Lamalibre',
		description:
			'A plugin ecosystem built around Portlama, a self-hosted secure tunneling platform.',
		applicationCategory: 'DeveloperApplication',
		operatingSystem: 'macOS, Linux',
		url: 'https://lamalibre.com',
		author: {
			'@type': 'Organization',
			name: 'Code Lama Software',
			url: 'https://github.com/lamalibre'
		},
		license: 'https://polyformproject.org/licenses/noncommercial/1.0.0/'
	})}</script>`}
</svelte:head>

<ParticleCanvas />
<Nav />

<main class="relative z-10">
	<Hero />
	<Overview />
	<CoreDiagram />
	<PluginSection />
	<ArchitectureSection />
	<HarmonySection />

	<!-- Use Cases teaser — links to use cases index -->
	<section class="relative px-6 py-20">
		<div class="mx-auto max-w-3xl">
			<RevealOnScroll>
				<a
					href="/use-case"
					class="group block rounded-2xl border border-zinc-800 bg-zinc-900/50 p-8 sm:p-10 transition-all hover:border-zinc-700 hover:bg-zinc-900"
				>
					<div class="flex items-start justify-between gap-4">
						<div>
							<span class="inline-block rounded-md bg-cyan-400/10 border border-cyan-400/20 px-2.5 py-0.5 font-mono text-[10px] font-medium text-cyan-400 uppercase tracking-wider mb-4">Use Cases</span>
							<h2 class="font-mono text-2xl font-semibold text-zinc-100 tracking-tight sm:text-3xl group-hover:text-cyan-400 transition-colors">
								See it in action
							</h2>
							<p class="mt-3 text-base text-zinc-400 leading-relaxed max-w-xl">
								From overnight AI builds to GPU pooling, remote access, and file sync — see how
								Lamalibre plugins orchestrate self-hosted infrastructure through ticket-scoped sessions.
							</p>
						</div>
						<svg viewBox="0 0 24 24" class="h-6 w-6 shrink-0 mt-2 text-zinc-600 group-hover:text-cyan-400 transition-colors" fill="none" stroke="currentColor" stroke-width="2">
							<path d="M5 12h14M12 5l7 7-7 7"/>
						</svg>
					</div>
					<div class="mt-5 flex flex-wrap gap-1.5">
						<span class="rounded-md px-2 py-0.5 font-mono text-[10px] font-medium text-cyan-400 bg-cyan-400/10">Full Ecosystem</span>
						<span class="rounded-md px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-400 bg-emerald-400/10">Remote Access</span>
						<span class="rounded-md px-2 py-0.5 font-mono text-[10px] font-medium text-amber-400 bg-amber-400/10">GPU Pooling</span>
						<span class="rounded-md px-2 py-0.5 font-mono text-[10px] font-medium text-violet-400 bg-violet-400/10">File Sync</span>
						<span class="rounded-md px-2 py-0.5 font-mono text-[10px] font-medium text-fuchsia-400 bg-fuchsia-400/10">Full Setup</span>
						<span class="rounded-md bg-zinc-800 px-2 py-0.5 font-mono text-[10px] text-zinc-500">5 scenarios</span>
					</div>
				</a>
			</RevealOnScroll>
		</div>
	</section>

	<GetStarted />
	<EcosystemDiagram />
	<SponsorSection />
</main>

<Footer />
