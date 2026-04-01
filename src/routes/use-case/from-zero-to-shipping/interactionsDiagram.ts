import type { InteractionNode, InteractionConnection } from './types';

export const interactionNodes: InteractionNode[] = [
	// Plugin servers (top, y=50) — these run on infrastructure
	{ id: 'srv-portlama', label: 'Portlama Hub', sublabel: 'ticket issuer · mTLS', x: 400, y: 50, color: '#22d3ee', kind: 'server', appearsAt: 1 },
	{ id: 'srv-sync', label: 'Sync Server', sublabel: 'file storage · scopes', x: 160, y: 150, color: '#a78bfa', kind: 'server', appearsAt: 6 },
	{ id: 'srv-herd', label: 'Herd Hub', sublabel: 'inference pool · routing', x: 400, y: 150, color: '#fbbf24', kind: 'server', appearsAt: 5 },
	{ id: 'srv-shell', label: 'Shell Server', sublabel: 'tmux relay · recording', x: 640, y: 150, color: '#34d399', kind: 'server', appearsAt: 6 },

	// Plugin agents / consumers (middle, y=270) — run on team/GPU machines
	{ id: 'agt-sync-alex', label: 'Sync Agent', sublabel: "Alex's MacBook", x: 80, y: 270, color: '#a78bfa', kind: 'agent', appearsAt: 3 },
	{ id: 'agt-sync-sara', label: 'Sync Agent', sublabel: "Sara's Desktop", x: 230, y: 270, color: '#a78bfa', kind: 'agent', appearsAt: 4 },
	{ id: 'agt-sync-lina', label: 'Sync Agent', sublabel: "Lina's MacBook", x: 380, y: 270, color: '#a78bfa', kind: 'agent', appearsAt: 4 },
	{ id: 'agt-herd-4090', label: 'Herd Agent', sublabel: 'RTX 4090 · 4 models', x: 530, y: 270, color: '#fbbf24', kind: 'agent', appearsAt: 5 },
	{ id: 'agt-herd-m2', label: 'Herd Agent', sublabel: 'M2 Ultra · 2 models', x: 680, y: 270, color: '#fbbf24', kind: 'agent', appearsAt: 5 },

	// Stakeholders who consume (bottom, y=390)
	{ id: 'u-alex', label: 'Alex', sublabel: 'all plugins · admin', x: 80, y: 390, color: '#34d399', kind: 'person', appearsAt: 3 },
	{ id: 'u-sara', label: 'Sara', sublabel: 'sync + herd + shell', x: 230, y: 390, color: '#60a5fa', kind: 'person', appearsAt: 4 },
	{ id: 'u-marco', label: 'Marco', sublabel: 'sync + herd', x: 380, y: 390, color: '#fbbf24', kind: 'person', appearsAt: 4 },
	{ id: 'u-lina', label: 'Lina', sublabel: 'sync (read)', x: 530, y: 390, color: '#f472b6', kind: 'person', appearsAt: 4 },
	{ id: 'u-caravana', label: 'Caravana', sublabel: 'sync + herd + shell', x: 680, y: 390, color: '#fb923c', kind: 'person', appearsAt: 10 }
];

export const interactionConnections: InteractionConnection[] = [
	// Portlama issues tickets to all servers
	{ from: 'srv-portlama', to: 'srv-sync', color: '#22d3ee', label: 'mTLS + tickets', appearsAt: 6 },
	{ from: 'srv-portlama', to: 'srv-herd', color: '#22d3ee', label: 'mTLS + tickets', appearsAt: 5 },
	{ from: 'srv-portlama', to: 'srv-shell', color: '#22d3ee', label: 'mTLS + tickets', appearsAt: 6 },

	// Sync agents ↔ Sync server
	{ from: 'agt-sync-alex', to: 'srv-sync', color: '#a78bfa', label: 'push/pull', appearsAt: 6 },
	{ from: 'agt-sync-sara', to: 'srv-sync', color: '#a78bfa', label: 'push/pull', appearsAt: 6 },
	{ from: 'agt-sync-lina', to: 'srv-sync', color: '#a78bfa', label: 'read-only', appearsAt: 6 },

	// Herd agents ↔ Herd hub
	{ from: 'agt-herd-4090', to: 'srv-herd', color: '#fbbf24', label: 'models', appearsAt: 5 },
	{ from: 'agt-herd-m2', to: 'srv-herd', color: '#fbbf24', label: 'models', appearsAt: 5 },

	// People → their agents / servers
	{ from: 'u-alex', to: 'agt-sync-alex', color: '#34d399', label: 'files', appearsAt: 3 },
	{ from: 'u-sara', to: 'agt-sync-sara', color: '#60a5fa', label: 'files', appearsAt: 4 },
	{ from: 'u-sara', to: 'srv-shell', color: '#60a5fa', label: 'terminal', appearsAt: 6 },
	{ from: 'u-sara', to: 'srv-herd', color: '#60a5fa', label: 'inference', appearsAt: 5 },
	{ from: 'u-marco', to: 'srv-herd', color: '#fbbf24', label: 'inference', appearsAt: 5 },
	{ from: 'u-lina', to: 'agt-sync-lina', color: '#f472b6', label: 'files', appearsAt: 4 },
	{ from: 'u-caravana', to: 'srv-sync', color: '#fb923c', label: 'clone', appearsAt: 10 },
	{ from: 'u-caravana', to: 'srv-herd', color: '#fb923c', label: 'prompts', appearsAt: 10 },
	{ from: 'u-caravana', to: 'srv-shell', color: '#fb923c', label: 'session', appearsAt: 10 }
];
