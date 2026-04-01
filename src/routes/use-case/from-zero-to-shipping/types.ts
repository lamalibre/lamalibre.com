export interface InfraNode {
	id: string;
	label: string;
	sublabel: string;
	x: number;
	y: number;
	color: string;
	icon: string;
	appearsAt: number;
}

export interface InfraConnection {
	from: string;
	to: string;
	color: string;
	label?: string;
	dashed?: boolean;
	appearsAt: number;
}

export interface AccessNode {
	id: string;
	label: string;
	sublabel: string;
	x: number;
	y: number;
	color: string;
	appearsAt: number;
}

export interface AccessConnection {
	from: string;
	to: string;
	color: string;
	label?: string;
	blocked?: boolean;
	appearsAt: number;
}

export interface InteractionNode {
	id: string;
	label: string;
	sublabel: string;
	x: number;
	y: number;
	color: string;
	kind: 'person' | 'server' | 'agent';
	appearsAt: number;
}

export interface InteractionConnection {
	from: string;
	to: string;
	color: string;
	label: string;
	appearsAt: number;
}

export interface TabSwitch {
	atLine: number;
	tab: 'infra' | 'access' | 'interactions';
}

export interface Step {
	phase: string;
	title: string;
	description: string;
	plugins: string[];
	terminal: string[];
	detail: string;
	tabSwitches?: TabSwitch[];
}

export type DiagramTab = 'infra' | 'access' | 'interactions';

export const pluginColorMap: Record<string, string> = {
	Portlama: '#22d3ee',
	Sync: '#a78bfa',
	Herd: '#fbbf24',
	Caravana: '#fb923c',
	Shell: '#34d399',
	Gate: '#f472b6',
	DNS: '#94a3b8',
	Infrastructure: '#64748b',
	'DO Spaces': '#0ea5e9',
	H100: '#e879f9'
};

export const nodeWidth = 140;
export const nodeHeight = 48;
