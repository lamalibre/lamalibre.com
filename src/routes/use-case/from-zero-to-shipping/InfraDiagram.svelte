<script lang="ts">
	import { infraNodes, infraConnections } from './infraDiagram';
	import { nodeWidth, nodeHeight } from './types';
	import type { InfraNode } from './types';

	let { currentStep }: { currentStep: number } = $props();

	let visibleNodes = $derived(infraNodes.filter((n) => n.appearsAt <= currentStep));
	let visibleConnections = $derived(infraConnections.filter((c) => c.appearsAt <= currentStep));

	function getNode(id: string): InfraNode | undefined {
		return infraNodes.find((n) => n.id === id);
	}
</script>

<svg viewBox="0 0 780 440" class="w-full" style="height: auto;">
	<!-- Tier lines -->
	<line x1="15" y1="105" x2="765" y2="105" stroke="#27272a" stroke-width="0.5" stroke-dasharray="4"/>
	<line x1="15" y1="215" x2="765" y2="215" stroke="#27272a" stroke-width="0.5" stroke-dasharray="4"/>
	<line x1="15" y1="325" x2="765" y2="325" stroke="#27272a" stroke-width="0.5" stroke-dasharray="4"/>

	<!-- Tier labels -->
	<text x="18" y="40" fill="#3f3f46" font-family="'Inter', sans-serif" font-size="8" font-weight="500">CLOUD</text>
	<text x="18" y="120" fill="#3f3f46" font-family="'Inter', sans-serif" font-size="8" font-weight="500">CORE SERVICES</text>
	<text x="18" y="230" fill="#3f3f46" font-family="'Inter', sans-serif" font-size="8" font-weight="500">GPU NODES</text>
	<text x="18" y="340" fill="#3f3f46" font-family="'Inter', sans-serif" font-size="8" font-weight="500">DEPLOY ENVS</text>

	<!-- Connections -->
	{#each visibleConnections as conn}
		{@const fromNode = getNode(conn.from)}
		{@const toNode = getNode(conn.to)}
		{#if fromNode && toNode}
			{@const fromY = fromNode.y + nodeHeight / 2}
			{@const toY = toNode.y - nodeHeight / 2}
			<line
				x1={fromNode.x} y1={fromY}
				x2={toNode.x} y2={toY}
				stroke={conn.color} stroke-width="1"
				stroke-dasharray={conn.dashed ? '5 3' : 'none'}
				opacity="0.25" class="animate-fade-in"
			/>
			{#if conn.label}
				<text
					x={(fromNode.x + toNode.x) / 2 + 8}
					y={(fromY + toY) / 2 + 3}
					text-anchor="middle" fill={conn.color}
					font-family="'JetBrains Mono', monospace" font-size="7" opacity="0.45"
				>{conn.label}</text>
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

	<!-- Deploy pipeline legend -->
	{#if currentStep >= 2}
		<g class="animate-fade-in">
			<text x="90" y="430" fill="#2dd4bf" font-family="'JetBrains Mono', monospace" font-size="8">alpha</text>
			<text x="145" y="430" fill="#52525b" font-family="'JetBrains Mono', monospace" font-size="8">→</text>
			<text x="165" y="430" fill="#38bdf8" font-family="'JetBrains Mono', monospace" font-size="8">beta</text>
			<text x="210" y="430" fill="#52525b" font-family="'JetBrains Mono', monospace" font-size="8">→</text>
			<text x="230" y="430" fill="#38bdf8" font-family="'JetBrains Mono', monospace" font-size="8">staging</text>
			<text x="300" y="430" fill="#52525b" font-family="'JetBrains Mono', monospace" font-size="8">→</text>
			<text x="320" y="430" fill="#22d3ee" font-family="'JetBrains Mono', monospace" font-size="8">production</text>
		</g>
	{/if}
</svg>
