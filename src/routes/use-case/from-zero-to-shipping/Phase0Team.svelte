<script lang="ts">
	import { onMount } from 'svelte';

	let mounted = $state(false);

	onMount(() => {
		const timer = setTimeout(() => {
			mounted = true;
		}, 300);
		return () => clearTimeout(timer);
	});

	const team = [
		{
			name: 'Alex',
			role: 'CTO · admin',
			hex: '#34d399',
			desc: 'Manages infrastructure, reviews all PRs, handles investor relations. The one setting everything up.',
			focus: 'infra · code review · investor ops',
			avatar: {
				badge: `<rect x="30" y="28" width="12" height="14" rx="2" fill="#18181b" stroke="#22d3ee" stroke-width="1"/><path d="M36 32v4" stroke="#22d3ee" stroke-width="1" stroke-linecap="round"/><circle cx="36" cy="38" r="1" fill="#22d3ee"/>`,
				extra: `<path d="M11 22c0-7 5.8-13 13-13s13 6 13 13" fill="none" stroke="#34d399" stroke-width="0.8" opacity="0.5"/>`
			}
		},
		{
			name: 'Sara',
			role: 'backend engineer',
			hex: '#60a5fa',
			desc: 'Writes the API layer, manages the database, and prepares training datasets. Works remotely.',
			focus: 'API · database · training data',
			avatar: {
				badge: `<rect x="30" y="29" width="14" height="11" rx="2" fill="#18181b" stroke="#60a5fa" stroke-width="1"/><path d="M33 32l2.5 2.5-2.5 2.5" stroke="#60a5fa" stroke-width="0.8" fill="none" stroke-linecap="round"/><line x1="37" y1="37" x2="40" y2="37" stroke="#60a5fa" stroke-width="0.8" stroke-linecap="round"/>`,
				extra: `<ellipse cx="8" cy="32" rx="4" ry="2" fill="none" stroke="#60a5fa" stroke-width="0.6" opacity="0.4"/><line x1="4" y1="32" x2="4" y2="36" stroke="#60a5fa" stroke-width="0.6" opacity="0.4"/><line x1="12" y1="32" x2="12" y2="36" stroke="#60a5fa" stroke-width="0.6" opacity="0.4"/>`
			}
		},
		{
			name: 'Marco',
			role: 'native app developer',
			hex: '#fbbf24',
			desc: 'Builds the macOS and Windows native clients. His workstation doubles as a GPU node for inference.',
			focus: 'macOS · Windows · native UI',
			avatar: {
				badge: `<rect x="30" y="28" width="14" height="12" rx="2" fill="#18181b" stroke="#fbbf24" stroke-width="1"/><line x1="30" y1="32" x2="44" y2="32" stroke="#fbbf24" stroke-width="0.8"/><rect x="32" y="34" width="4" height="3" rx="0.5" fill="none" stroke="#fbbf24" stroke-width="0.5" opacity="0.5"/><rect x="38" y="34" width="4" height="3" rx="0.5" fill="none" stroke="#fbbf24" stroke-width="0.5" opacity="0.5"/>`,
				extra: ''
			}
		},
		{
			name: 'Lina',
			role: 'designer / frontend',
			hex: '#f472b6',
			desc: 'Designs the UI and builds the frontend. Needs to see the codebase but should only write to the design directory.',
			focus: 'UI design · frontend · Figma',
			avatar: {
				badge: `<path d="M36 28l6 8-2 2-8-6z" fill="none" stroke="#f472b6" stroke-width="1"/><circle cx="36" cy="28" r="1.5" fill="#f472b6" opacity="0.4"/>`,
				extra: `<circle cx="6" cy="34" r="2" fill="none" stroke="#f472b6" stroke-width="0.6" opacity="0.4"/><circle cx="8" cy="38" r="1.5" fill="none" stroke="#e879f9" stroke-width="0.6" opacity="0.3"/>`
			}
		}
	];
</script>

<!-- ── TEAM ── -->
<div class="max-w-3xl mx-auto px-4">
	<!-- Section header -->
	<div class="text-center mb-8 team-fade" class:team-visible={mounted} style="--delay: 0ms">
		<span class="font-mono text-[10px] font-medium uppercase tracking-[0.3em] text-zinc-500">
			who's building this
		</span>
		<h3 class="font-mono text-2xl font-semibold text-zinc-100 sm:text-3xl mt-2">
			The Team
		</h3>
	</div>

	<!-- Team cards — 2x2 grid -->
	<div class="grid gap-4 sm:grid-cols-2">
		{#each team as member, i}
			<div
				class="team-card rounded-2xl border bg-zinc-900/50 p-5"
				class:team-card-visible={mounted}
				style="--card-delay: {400 + i * 300}ms; border-color: color-mix(in srgb, {member.hex} 20%, transparent)"
			>
				<div class="flex items-center gap-3 mb-3">
					<svg viewBox="0 0 48 48" class="h-12 w-12 shrink-0 team-avatar" aria-hidden="true"
						class:team-avatar-visible={mounted}
						style="--avatar-delay: {700 + i * 300}ms"
					>
						<circle cx="24" cy="24" r="22" fill="none" stroke={member.hex} stroke-width="1.5"/>
						<circle cx="24" cy="18" r="7" fill="none" stroke={member.hex} stroke-width="1.2"/>
						<path d="M10 42c0-9 6.5-14 14-14s14 5 14 14" fill="none" stroke={member.hex} stroke-width="1.2"/>
						{@html member.avatar.badge}
						{@html member.avatar.extra}
					</svg>
					<div>
						<h4 class="font-mono text-sm font-semibold" style="color: {member.hex}">{member.name}</h4>
						<span class="font-mono text-[10px] text-zinc-500">{member.role}</span>
					</div>
				</div>
				<p class="text-xs text-zinc-500 leading-relaxed mb-3">
					{member.desc}
				</p>
				<div
					class="font-mono text-[10px] text-zinc-600 team-focus"
					class:team-focus-visible={mounted}
					style="--focus-delay: {1000 + i * 300}ms"
				>
					{member.focus}
				</div>
			</div>
		{/each}
	</div>
</div>

<style>
	/* ── Section header fade-up ── */
	.team-fade {
		opacity: 0;
		transform: translateY(20px);
		transition:
			opacity 1s cubic-bezier(0.16, 1, 0.3, 1),
			transform 1s cubic-bezier(0.16, 1, 0.3, 1);
		transition-delay: var(--delay, 0ms);
	}

	.team-visible {
		opacity: 1;
		transform: translateY(0);
	}

	/* ── Card entrance — scale + fade ── */
	.team-card {
		opacity: 0;
		transform: translateY(24px) scale(0.96);
		transition:
			opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1),
			transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);
		transition-delay: var(--card-delay, 0ms);
	}

	.team-card-visible {
		opacity: 1;
		transform: translateY(0) scale(1);
	}

	/* ── Avatar draws in with a subtle scale ── */
	.team-avatar {
		opacity: 0;
		transform: scale(0.7);
		transition:
			opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1),
			transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
		transition-delay: var(--avatar-delay, 0ms);
	}

	.team-avatar-visible {
		opacity: 1;
		transform: scale(1);
	}

	/* ── Focus line fades in last ── */
	.team-focus {
		opacity: 0;
		transition: opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1);
		transition-delay: var(--focus-delay, 0ms);
	}

	.team-focus-visible {
		opacity: 1;
	}
</style>
