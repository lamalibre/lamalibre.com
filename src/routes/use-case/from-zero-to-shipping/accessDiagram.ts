import type { AccessNode, AccessConnection } from './types';

export const accessNodes: AccessNode[] = [
	// Scopes (center, y=50)
	{ id: 'scope-product', label: '/product/**', sublabel: 'Proprietary SaaS', x: 200, y: 50, color: '#22d3ee', appearsAt: 0 },
	{ id: 'scope-oss', label: '/oss/**', sublabel: 'Open source libs', x: 420, y: 50, color: '#a78bfa', appearsAt: 0 },
	{ id: 'scope-freelance', label: '/freelance/**', sublabel: 'Investor favors', x: 640, y: 50, color: '#f97316', appearsAt: 0 },

	// Portlama hub (center, y=160)
	{ id: 'hub', label: 'Portlama Hub', sublabel: 'Ticket issuer · mTLS', x: 420, y: 155, color: '#22d3ee', appearsAt: 1 },

	// Team (y=270)
	{ id: 'p-alex', label: 'Alex (admin)', sublabel: 'rw everywhere', x: 110, y: 270, color: '#34d399', appearsAt: 3 },
	{ id: 'p-sara', label: 'Sara', sublabel: 'product + oss rw', x: 280, y: 270, color: '#60a5fa', appearsAt: 4 },
	{ id: 'p-marco', label: 'Marco', sublabel: 'product + oss rw', x: 450, y: 270, color: '#fbbf24', appearsAt: 4 },
	{ id: 'p-lina', label: 'Lina', sublabel: 'read + /design rw', x: 620, y: 270, color: '#f472b6', appearsAt: 4 },

	// External (y=380)
	{ id: 'p-oss-contrib', label: 'OSS Contributor', sublabel: '/oss/libfoo read · 7d', x: 280, y: 380, color: '#94a3b8', appearsAt: 7 },
	{ id: 'p-investor', label: "Investor's Friend", sublabel: '/freelance/landing rw · 30d', x: 550, y: 380, color: '#f97316', appearsAt: 8 },

	// Caravana (y=380)
	{ id: 'p-caravana', label: 'Caravana', sublabel: 'all scopes read + freelance rw', x: 110, y: 380, color: '#fb923c', appearsAt: 10 }
];

export const accessConnections: AccessConnection[] = [
	// Hub to scopes
	{ from: 'hub', to: 'scope-product', color: '#22d3ee', appearsAt: 1 },
	{ from: 'hub', to: 'scope-oss', color: '#22d3ee', appearsAt: 1 },
	{ from: 'hub', to: 'scope-freelance', color: '#22d3ee', appearsAt: 1 },

	// Alex → all scopes (admin)
	{ from: 'p-alex', to: 'hub', color: '#34d399', label: '*:**', appearsAt: 3 },

	// Sara → product + oss
	{ from: 'p-sara', to: 'hub', color: '#60a5fa', label: 'product+oss', appearsAt: 4 },

	// Marco → product + oss
	{ from: 'p-marco', to: 'hub', color: '#fbbf24', label: 'product+oss', appearsAt: 4 },

	// Lina → product read + design rw
	{ from: 'p-lina', to: 'hub', color: '#f472b6', label: 'read+design', appearsAt: 4 },

	// OSS contrib → oss only
	{ from: 'p-oss-contrib', to: 'hub', color: '#94a3b8', label: '/oss/libfoo', appearsAt: 7 },

	// Investor friend → freelance only
	{ from: 'p-investor', to: 'hub', color: '#f97316', label: '/freelance/*', appearsAt: 8 },

	// Caravana → multiple scopes
	{ from: 'p-caravana', to: 'hub', color: '#fb923c', label: 'compound', appearsAt: 10 },

	// Blocked connections (red, shown as X)
	{ from: 'p-lina', to: 'scope-freelance', color: '#ef4444', blocked: true, appearsAt: 4 },
	{ from: 'p-oss-contrib', to: 'scope-product', color: '#ef4444', blocked: true, appearsAt: 7 },
	{ from: 'p-oss-contrib', to: 'scope-freelance', color: '#ef4444', blocked: true, appearsAt: 7 },
	{ from: 'p-investor', to: 'scope-product', color: '#ef4444', blocked: true, appearsAt: 8 },
	{ from: 'p-investor', to: 'scope-oss', color: '#ef4444', blocked: true, appearsAt: 8 }
];
