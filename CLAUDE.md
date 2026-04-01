# CLAUDE.md — lamalibre.com

## What is this?

The public website for the Lamalibre ecosystem at lamalibre.com. A single-page marketing/docs site built with SvelteKit 5 and deployed as a static site.

## Build Commands

```bash
pnpm install
pnpm build        # Outputs to build/
pnpm check        # TypeScript + Svelte check
pnpm preview      # Preview production build locally
```

## Tech Stack

- **SvelteKit 5** with Svelte 5 runes, adapter-static
- **Tailwind CSS v4** via @tailwindcss/vite
- **TypeScript** strict mode
- **pnpm** package manager

## Architecture

Single-page landing site. All sections are components in `src/lib/components/`:

| Component | Purpose |
|-----------|---------|
| `ParticleCanvas` | Animated constellation background (canvas 2d) |
| `Nav` | Fixed nav bar with scroll-aware transparency |
| `Hero` | Typed title animation + CTAs |
| `Overview` | Project grid showing all 10 projects |
| `CoreDiagram` | Animated SVG of Portlama's architecture |
| `PluginSection` | Plugin cards + detail modal on click |
| `ArchitectureSection` | Architecture cards (dual-mode, anatomy, security) with modal |
| `HarmonySection` | Intelligence chain flow + shared DNA modal |
| `GetStarted` | Install commands for each plugin |
| `EcosystemDiagram` | Orbital SVG of the full ecosystem |
| `Footer` | Links + copyright |

Reusable:
- `PathModal` — Fullscreen overlay with blur backdrop + X close
- `RevealOnScroll` — Intersection Observer reveal animation wrapper

Plugin data lives in `src/lib/data/plugins.ts`.

## Conventions

- Svelte 5 runes (`$state`, `$derived`, `$effect`, `$props`)
- Tailwind utility classes only (no CSS files beyond `app.css`)
- Dark terminal aesthetic: `zinc-950` bg, `zinc-900` cards, `cyan-400` accents
- All interactive overlays use the `PathModal` component
- Static output — no server-side logic, no API routes
