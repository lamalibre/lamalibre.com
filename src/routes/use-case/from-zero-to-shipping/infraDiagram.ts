import type { InfraNode, InfraConnection } from './types';

export const infraNodes: InfraNode[] = [
	// Cloud tier (y=50)
	{ id: 'do-droplet', label: 'DO Droplet', sublabel: 'Portlama Hub · NYC1', x: 280, y: 50, color: '#22d3ee', icon: 'cloud', appearsAt: 1 },
	{ id: 'do-spaces', label: 'DO Spaces', sublabel: 'Training staging', x: 500, y: 50, color: '#0ea5e9', icon: 'db', appearsAt: 9 },
	{ id: 'h100', label: 'H100 GPU', sublabel: 'On-demand · NYC1', x: 680, y: 50, color: '#e879f9', icon: 'gpu', appearsAt: 9 },

	// Core services (y=160)
	{ id: 'nuc', label: 'NUC', sublabel: 'Sync · Caravana · Shell', x: 280, y: 160, color: '#a78bfa', icon: 'server', appearsAt: 2 },
	{ id: 'nas', label: 'NAS', sublabel: 'Backups · Archives', x: 90, y: 160, color: '#64748b', icon: 'storage', appearsAt: 2 },

	// GPU nodes (y=270)
	{ id: 'alex-server', label: "Alex's Server", sublabel: 'RTX 4090 · 24GB', x: 170, y: 270, color: '#fbbf24', icon: 'gpu', appearsAt: 5 },
	{ id: 'marco-studio', label: "Marco's Studio", sublabel: 'M2 Ultra · 64GB', x: 400, y: 270, color: '#fbbf24', icon: 'gpu', appearsAt: 5 },

	// Deployment env (y=380)
	{ id: 'optiplex', label: 'Dell OptiPlex', sublabel: 'alpha · DB', x: 90, y: 380, color: '#2dd4bf', icon: 'server', appearsAt: 2 },
	{ id: 'r730-1', label: 'R730 #1', sublabel: 'staging', x: 250, y: 380, color: '#38bdf8', icon: 'server', appearsAt: 2 },
	{ id: 'r730-2', label: 'R730 #2', sublabel: 'beta', x: 400, y: 380, color: '#38bdf8', icon: 'server', appearsAt: 2 },
	{ id: 'pi-cluster', label: 'Pi Cluster (x3)', sublabel: 'edge · ARM · mon', x: 570, y: 380, color: '#fb7185', icon: 'server', appearsAt: 2 }
];

export const infraConnections: InfraConnection[] = [
	// Hub ↔ core
	{ from: 'do-droplet', to: 'nuc', color: '#22d3ee', label: 'tunnel', appearsAt: 2 },
	{ from: 'do-droplet', to: 'alex-server', color: '#22d3ee', dashed: true, appearsAt: 5 },
	{ from: 'do-droplet', to: 'marco-studio', color: '#22d3ee', dashed: true, appearsAt: 5 },

	// NUC ↔ NAS
	{ from: 'nuc', to: 'nas', color: '#64748b', label: 'backup', appearsAt: 2 },

	// GPU ↔ NUC (Herd)
	{ from: 'alex-server', to: 'nuc', color: '#fbbf24', label: 'herd', appearsAt: 5 },
	{ from: 'marco-studio', to: 'nuc', color: '#fbbf24', label: 'herd', appearsAt: 5 },

	// Cloud training
	{ from: 'nuc', to: 'do-spaces', color: '#0ea5e9', label: 'sync staging', appearsAt: 9 },
	{ from: 'do-spaces', to: 'h100', color: '#e879f9', label: 'internal', appearsAt: 9 },

	// Deployment pipeline: NUC → deploy environments
	{ from: 'nuc', to: 'optiplex', color: '#2dd4bf', dashed: true, label: 'deploy', appearsAt: 2 },
	{ from: 'nuc', to: 'r730-1', color: '#38bdf8', dashed: true, appearsAt: 2 },
	{ from: 'nuc', to: 'r730-2', color: '#38bdf8', dashed: true, appearsAt: 2 },
	{ from: 'nuc', to: 'pi-cluster', color: '#fb7185', dashed: true, appearsAt: 2 }
];
