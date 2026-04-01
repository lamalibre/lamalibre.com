# lamalibre.com

The website for [Lamalibre](https://lamalibre.com) — a plugin ecosystem for self-hosted infrastructure, built around [Portlama](https://github.com/lamalibre/portlama).

## Tech Stack

- **SvelteKit 5** with Svelte 5 runes
- **Tailwind CSS v4**
- **TypeScript** (strict mode)
- **Static adapter** — prerendered to static HTML/CSS/JS
- **Self-hosted fonts** — Inter + JetBrains Mono (no external font CDN)

## Development

```bash
pnpm install
pnpm dev
```

## Build

```bash
pnpm build
pnpm preview   # preview the production build locally
```

The static output is written to `build/`.

## Deployment

Deployed to GitHub Pages via the workflow in `.github/workflows/deploy.yml`. Pushes to `main` trigger a build and deploy automatically.

Custom domain: `lamalibre.com` (configured via `static/CNAME`).

## License

[PolyForm Noncommercial 1.0.0](LICENSE)

Third-party font licenses are documented in [THIRD_PARTY_LICENSES](THIRD_PARTY_LICENSES).
