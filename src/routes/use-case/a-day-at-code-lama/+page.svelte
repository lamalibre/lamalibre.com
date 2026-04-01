<script lang="ts">
	import ParticleCanvas from '$lib/components/ParticleCanvas.svelte';
	import Nav from '$lib/components/Nav.svelte';
	import UseCaseSection from '$lib/components/UseCaseSection.svelte';
	import Footer from '$lib/components/Footer.svelte';
</script>

<svelte:head>
	<title>A Day at Code Lama — Lamalibre Use Case</title>
	<link rel="canonical" href="https://lamalibre.com/use-case/a-day-at-code-lama" />
	<meta
		name="description"
		content="See how Lamalibre plugins work together in a real scenario: file sync with scoped tickets, overnight AI feature builds, and GPU pooling across machines."
	/>
	<meta property="og:title" content="A Day at Code Lama — Lamalibre Use Case" />
	<meta
		property="og:description"
		content="Two developers, one team member, three devices, one self-hosted infrastructure. Files sync through tickets, AI builds features overnight."
	/>
	<meta property="og:type" content="article" />
	<meta property="og:url" content="https://lamalibre.com/use-case/a-day-at-code-lama" />
	<meta property="og:image" content="https://lamalibre.com/og-image.png" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<ParticleCanvas />
<Nav />

<main class="relative z-10 pt-16">
	<UseCaseSection />
</main>

<Footer />
