<script lang="ts">
	import ParticleCanvas from '$lib/components/ParticleCanvas.svelte';
	import Nav from '$lib/components/Nav.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import Overview from '$lib/components/Overview.svelte';
	import CoreDiagram from '$lib/components/CoreDiagram.svelte';
	import PluginSection from '$lib/components/PluginSection.svelte';
	import ArchitectureSection from '$lib/components/ArchitectureSection.svelte';
	import HarmonySection from '$lib/components/HarmonySection.svelte';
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
	<GetStarted />
	<EcosystemDiagram />
	<SponsorSection />
</main>

<Footer />
