<script lang="ts">
	import { interactionNodes, interactionConnections } from './interactionsDiagram';
	import { nodeWidth, nodeHeight } from './types';
	import type { InteractionNode } from './types';

	let { currentStep }: { currentStep: number } = $props();

	let visibleNodes = $derived(interactionNodes.filter((n) => n.appearsAt <= currentStep));
	let visibleConns = $derived(interactionConnections.filter((c) => c.appearsAt <= currentStep));

	function getNode(id: string): InteractionNode | undefined {
		return interactionNodes.find((n) => n.id === id);
	}
</script>

<svg viewBox="0 0 780 440" class="w-full" style="height: auto;">
	<!-- Zone backgrounds -->
	<rect x="15" y="15" width="750" height="75" rx="8" fill="#22d3ee" opacity="0.03"/>
	<text x="25" y="32" fill="#3f3f46" font-family="'Inter', sans-serif" font-size="8" font-weight="500">PLUGIN SERVERS</text>

	<rect x="15" y="110" width="750" height="65" rx="8" fill="#a78bfa" opacity="0.03"/>

	<rect x="15" y="210" width="750" height="75" rx="8" fill="#fbbf24" opacity="0.03"/>
	<text x="25" y="227" fill="#3f3f46" font-family="'Inter', sans-serif" font-size="8" font-weight="500">PLUGIN AGENTS (on devices)</text>

	<rect x="15" y="330" width="750" height="75" rx="8" fill="#34d399" opacity="0.03"/>
	<text x="25" y="347" fill="#3f3f46" font-family="'Inter', sans-serif" font-size="8" font-weight="500">CONSUMERS (people + bots)</text>

	<!-- Connections -->
	{#each visibleConns as conn}
		{@const fromNode = getNode(conn.from)}
		{@const toNode = getNode(conn.to)}
		{#if fromNode && toNode}
			{@const fromY = fromNode.y + (fromNode.y < toNode.y ? nodeHeight / 2 : -nodeHeight / 2)}
			{@const toY = toNode.y + (toNode.y < fromNode.y ? nodeHeight / 2 : -nodeHeight / 2)}
			<line
				x1={fromNode.x} y1={fromY}
				x2={toNode.x} y2={toY}
				stroke={conn.color} stroke-width="1"
				stroke-dasharray="5 3" opacity="0.2"
				class="animate-fade-in"
			/>
			{#if conn.label}
				{@const mx = (fromNode.x + toNode.x) / 2}
				{@const my = (fromY + toY) / 2}
				<rect x={mx - 22} y={my - 7} width="44" height="14" rx="3" fill="#18181b" opacity="0.8"/>
				<text
					x={mx} y={my + 3}
					text-anchor="middle" fill={conn.color}
					font-family="'JetBrains Mono', monospace" font-size="6" opacity="0.7"
				>{conn.label}</text>
			{/if}
		{/if}
	{/each}

	<!-- Nodes -->
	{#each visibleNodes as node}
		<g class="animate-fade-in">
			{#if node.kind === 'server'}
				<!-- Server: double border -->
				<rect
					x={node.x - nodeWidth / 2} y={node.y - nodeHeight / 2}
					width={nodeWidth} height={nodeHeight} rx="8"
					fill="#18181b" stroke={node.color} stroke-width="2"
				/>
				<rect
					x={node.x - nodeWidth / 2 + 3} y={node.y - nodeHeight / 2 + 3}
					width={nodeWidth - 6} height={nodeHeight - 6} rx="5"
					fill="none" stroke={node.color} stroke-width="0.5" opacity="0.3"
				/>
			{:else if node.kind === 'agent'}
				<!-- Agent: dashed border -->
				<rect
					x={node.x - nodeWidth / 2} y={node.y - nodeHeight / 2}
					width={nodeWidth} height={nodeHeight} rx="8"
					fill="#18181b" stroke={node.color} stroke-width="1.5"
					stroke-dasharray="6 3"
				/>
			{:else}
				<!-- Person: solid -->
				<rect
					x={node.x - nodeWidth / 2} y={node.y - nodeHeight / 2}
					width={nodeWidth} height={nodeHeight} rx="8"
					fill="#18181b" stroke={node.color} stroke-width="1.5"
				/>
			{/if}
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
		<rect x="25" y="420" width="30" height="12" rx="3" fill="none" stroke="#22d3ee" stroke-width="1.5"/>
		<rect x="28" y="423" width="24" height="6" rx="2" fill="none" stroke="#22d3ee" stroke-width="0.5" opacity="0.3"/>
		<text x="62" y="429" fill="#52525b" font-family="'Inter', sans-serif" font-size="7">server</text>

		<rect x="110" y="420" width="30" height="12" rx="3" fill="none" stroke="#a78bfa" stroke-width="1.5" stroke-dasharray="4 2"/>
		<text x="147" y="429" fill="#52525b" font-family="'Inter', sans-serif" font-size="7">agent</text>

		<rect x="195" y="420" width="30" height="12" rx="3" fill="none" stroke="#34d399" stroke-width="1.5"/>
		<text x="232" y="429" fill="#52525b" font-family="'Inter', sans-serif" font-size="7">consumer</text>
	</g>
</svg>
