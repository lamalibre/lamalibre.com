export interface Plugin {
	id: string;
	name: string;
	role: string;
	tagline: string;
	description: string;
	color: string;
	status: 'complete' | 'progress' | 'planned';
	features: string[];
	github: string;
	docs: string;
}

export const GITHUB_ORG = 'https://github.com/lamalibre';
export const DOCS_BASE = 'https://lamalibre.github.io';

export const plugins: Plugin[] = [
	{
		id: 'shell',
		name: 'Shell',
		role: 'Terminal',
		tagline: 'Access any machine. No SSH required.',
		description:
			'Secure remote terminal via tmux + WebSocket relay. 5-gate authentication with time windows, session recording, and a native desktop app.',
		color: 'emerald',
		status: 'complete',
		features: [
			'Secure remote terminal via tmux + WebSocket relay',
			'5-gate authentication with time windows',
			'Session recording and playback',
			'Desktop app with native terminal rendering'
		],
		github: 'https://github.com/lamalibre/shell',
		docs: 'https://lamalibre.github.io/shell/'
	},
	{
		id: 'sync',
		name: 'Sync',
		role: 'Files',
		tagline: 'Bidirectional file sync. 40+ cloud providers.',
		description:
			'iCloud-style archive and restore with per-project encryption. Scheduled syncs, bandwidth throttling, and conflict resolution with visual diffs.',
		color: 'violet',
		status: 'complete',
		features: [
			'iCloud-style archive and restore',
			'Per-project encryption with rclone',
			'Scheduled syncs with bandwidth throttling',
			'Conflict resolution with visual diffs'
		],
		github: 'https://github.com/lamalibre/sync',
		docs: 'https://lamalibre.github.io/sync/'
	},
	{
		id: 'herd',
		name: 'Herd',
		role: 'AI Pool',
		tagline: 'Pool AI models across your machines.',
		description:
			'Zero-config load balancing for Ollama, LM Studio, and more. Model affinity routing, circuit breakers, and a dual API surface — OpenAI-compatible + Ollama native.',
		color: 'amber',
		status: 'complete',
		features: [
			'Zero-config load balancing for Ollama, LM Studio, and more',
			'Model affinity routing with circuit breakers',
			'Dual API surface — OpenAI-compatible + Ollama native',
			'Kiosk mode for public inference endpoints'
		],
		github: 'https://github.com/lamalibre/herd',
		docs: 'https://lamalibre.github.io/herd/'
	},
	{
		id: 'gate',
		name: 'Gate',
		role: 'VPN',
		tagline: 'VPN tunnels between your agents.',
		description:
			'WireGuard, OpenVPN, and Nebula backend orchestration. Automatic key rotation, peer management, and multi-hop routing through agent mesh.',
		color: 'rose',
		status: 'complete',
		features: [
			'WireGuard, OpenVPN, and Nebula backends',
			'Orchestration only — never embeds VPN software',
			'Automatic key rotation and peer management',
			'Multi-hop routing through agent mesh'
		],
		github: 'https://github.com/lamalibre/gate',
		docs: 'https://lamalibre.github.io/gate/'
	},
	{
		id: 'caravana',
		name: 'Caravana',
		role: 'Auto-Dev',
		tagline: 'AI builds features while you sleep.',
		description:
			'Takes feature backlog items, provisions VMs, runs a 12-step Claude Code pipeline, and pushes branches. Overnight, express, and balanced scheduling modes.',
		color: 'orange',
		status: 'complete',
		features: [
			'Backlog \u2192 VM \u2192 Claude Code \u2192 Branch — fully autonomous',
			'12-step pipeline with automatic quality grading',
			'Overnight, express, and balanced scheduling modes',
			'Local VMs (Multipass) or cloud (DigitalOcean)'
		],
		github: 'https://github.com/lamalibre/caravana',
		docs: 'https://lamalibre.github.io/caravana/'
	},
	{
		id: 'uyarlama',
		name: 'Uyarlama',
		role: 'ML Training',
		tagline: 'Train and fine-tune models locally.',
		description:
			'End-to-end local-first ML training workflows. Polyglot: Rust core, Python ML engine, SvelteKit UI. Plugin architecture for Text, Vision, Code, Audio, Eval.',
		color: 'pink',
		status: 'progress',
		features: [
			'End-to-end local-first ML training workflows',
			'Polyglot: Rust core, Python ML engine, SvelteKit UI',
			'Plugin architecture — Text, Vision, Code, Audio, Eval',
			'LanceDB vector store with FastEmbed embeddings'
		],
		github: 'https://github.com/lamalibre/uyarlama',
		docs: 'https://lamalibre.github.io/uyarlama/'
	},
	{
		id: 'nerd',
		name: 'Nerd',
		role: 'Analysis',
		tagline: 'Deep codebase analysis and profiling.',
		description:
			'Language detection, architecture mapping, complexity hotspots, dependency graphs. Feeds intelligence to Shepherd and Caravana.',
		color: 'teal',
		status: 'progress',
		features: [
			'AST parsing with incremental indexing',
			'Architecture mapping and complexity hotspots',
			'Semantic search via Herd/Uyarlama',
			'Feeds intelligence to Shepherd and Caravana'
		],
		github: 'https://github.com/lamalibre/nerd',
		docs: 'https://lamalibre.github.io/nerd/'
	},
	{
		id: 'shepherd',
		name: 'Shepherd',
		role: 'Orchestrator',
		tagline: 'Orchestrate AI development workflows.',
		description:
			'Manages Claude Code scopes (feature, audit, bootstrap, maintenance) and skill activation. Four built-in orchestration patterns and postures.',
		color: 'sky',
		status: 'progress',
		features: [
			'Manages Claude Code scopes and skill activation',
			'Four built-in orchestration patterns',
			'Four development postures',
			'Ephemeral scope activation with MCP'
		],
		github: 'https://github.com/lamalibre/shepherd',
		docs: 'https://lamalibre.github.io/shepherd/'
	},
	{
		id: 'fleece',
		name: 'Fleece',
		role: 'Components',
		tagline: '50+ web components. Framework agnostic.',
		description:
			'Lit 3 web component library with React, Angular, and Blazor wrappers. Dark terminal aesthetic, Storybook, i18n, and WCAG 2.1 AA accessibility.',
		color: 'lime',
		status: 'progress',
		features: [
			'50+ framework-agnostic web components (Lit 3)',
			'React, Angular, and Blazor wrappers',
			'Theme system with dark terminal aesthetic',
			'WCAG 2.1 AA accessibility'
		],
		github: 'https://github.com/lamalibre/fleece',
		docs: 'https://lamalibre.github.io/fleece/'
	}
];

export const pluginColorMap: Record<string, string> = {
	emerald: '#34d399',
	violet: '#a78bfa',
	amber: '#fbbf24',
	rose: '#fb7185',
	orange: '#fb923c',
	pink: '#f472b6',
	teal: '#2dd4bf',
	sky: '#38bdf8',
	lime: '#a3e635',
	cyan: '#22d3ee'
};
