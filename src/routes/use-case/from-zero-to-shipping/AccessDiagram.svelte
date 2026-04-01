<script lang="ts">
	import { accessNodes, accessConnections } from './accessDiagram';
	import { nodeWidth, nodeHeight } from './types';
	import type { AccessNode } from './types';

	let { currentStep }: { currentStep: number } = $props();

	let visibleNodes = $derived(accessNodes.filter((n) => n.appearsAt <= currentStep));
	let visibleConns = $derived(accessConnections.filter((c) => c.appearsAt <= currentStep));

	function getNode(id: string): AccessNode | undefined {
		return accessNodes.find((n) => n.id === id);
	}
</script>

<svg viewBox="0 0 780 440" class="w-full" style="height: auto;">
	<!-- Zone backgrounds -->
	<rect x="15" y="15" width="750" height="80" rx="8" fill="#22d3ee" opacity="0.03"/>
	<text x="25" y="32" fill="#3f3f46" font-family="'Inter', sans-serif" font-size="8" font-weight="500">SCOPES</text>

	<rect x="15" y="200" width="750" height="70" rx="8" fill="#34d399" opacity="0.03"/>
	<text x="25" y="217" fill="#3f3f46" font-family="'Inter', sans-serif" font-size="8" font-weight="500">CORE TEAM</text>

	<rect x="15" y="310" width="750" height="70" rx="8" fill="#94a3b8" opacity="0.03"/>
	<text x="25" y="327" fill="#3f3f46" font-family="'Inter', sans-serif" font-size="8" font-weight="500">EXTERNAL + AGENTS</text>

	<!-- Connections (behind nodes) -->
	{#each visibleConns as conn}
		{@const fromNode = getNode(conn.from)}
		{@const toNode = getNode(conn.to)}
		{#if fromNode && toNode}
			{#if conn.blocked}
				<!-- Blocked connection: red dashed with X -->
				<line
					x1={fromNode.x} y1={fromNode.y - 20}
					x2={toNode.x} y2={toNode.y + 20}
					stroke="#ef4444" stroke-width="0.8"
					stroke-dasharray="3 4" opacity="0.2"
					class="animate-fade-in"
				/>
				<!-- X mark at midpoint -->
				{@const mx = (fromNode.x + toNode.x) / 2}
				{@const my = (fromNode.y + toNode.y) / 2}
				<line x1={mx - 4} y1={my - 4} x2={mx + 4} y2={my + 4} stroke="#ef4444" stroke-width="1.5" opacity="0.4" class="animate-fade-in"/>
				<line x1={mx + 4} y1={my - 4} x2={mx - 4} y2={my + 4} stroke="#ef4444" stroke-width="1.5" opacity="0.4" class="animate-fade-in"/>
			{:else}
				<line
					x1={fromNode.x} y1={fromNode.y - 20}
					x2={toNode.x} y2={toNode.y + 20}
					stroke={conn.color} stroke-width="1"
					stroke-dasharray="5 3" opacity="0.25"
					class="animate-fade-in"
				/>
				{#if conn.label}
					<text
						x={(fromNode.x + toNode.x) / 2 + 10}
						y={(fromNode.y + toNode.y) / 2 + 3}
						text-anchor="middle" fill={conn.color}
						font-family="'JetBrains Mono', monospace" font-size="7" opacity="0.5"
					>{conn.label}</text>
				{/if}
			{/if}
		{/if}
	{/each}

	<!-- Nodes -->
	{#each visibleNodes as node}
		<g class="animate-fade-in">
			<rect
				x={node.x - nodeWidth / 2} y={node.y - nodeHeight / 2}
				width={nodeWidth} height={nodeHeight} rx="8"
				fill="#18181b" stroke={node.color} stroke-width="1.5"
			/>
			<text x={node.x} y={node.y + 2} text-anchor="middle"
				fill={node.color} font-family="'JetBrains Mono', monospace"
				font-size="10" font-weight="500"
			>{node.label}</text>
			<text x={node.x} y={node.y + 15} text-anchor="middle"
				fill="#52525b" font-family="'Inter', sans-serif" font-size="7"
			>{node.sublabel}</text>
		</g>
	{/each}

	<!-- Legend -->
	<g>
		<line x1="25" y1="420" x2="45" y2="420" stroke="#34d399" stroke-width="1" stroke-dasharray="5 3" opacity="0.5"/>
		<text x="50" y="423" fill="#52525b" font-family="'Inter', sans-serif" font-size="7">authorized</text>
		<line x1="120" y1="416" x2="128" y2="424" stroke="#ef4444" stroke-width="1.5" opacity="0.5"/>
		<line x1="128" y1="416" x2="120" y2="424" stroke="#ef4444" stroke-width="1.5" opacity="0.5"/>
		<text x="135" y="423" fill="#52525b" font-family="'Inter', sans-serif" font-size="7">blocked — not in ticket</text>
	</g>
</svg>
