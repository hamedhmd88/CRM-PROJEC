# CRM Project

This repository is a modular Next.js CRM application. Product requirements and approved decisions are indexed in [docs/INDEX.md](docs/INDEX.md). The executable [code structure](docs/architecture/code-structure.md) explains ownership and import boundaries.

## Local development

Use Node.js 24 and the lockfile. Follow the [backend setup](docs/development/backend-local.md) for private environment values, local infrastructure and migrations. The [command reference](docs/development/commands.md) explains command effects and test isolation.

```bash
npm ci
npm run dev
```

The app uses local Geist and Vazirmatn assets for English and Persian. The synthetic component preview is available at `/dev/foundations` in development only.

## Code ownership

- `src/app`: Next.js route, layout and HTTP entry files.
- `src/server`: authorized services, identity, persistence and trusted boundaries.
- `src/shared/contracts`: Zod transport schemas shared by browser and server.
- `src/features`: domain UI and feature-specific presentation.
- `src/components/ui/<component>`: reusable controls and compositions with owned CSS.
- `src/components/layouts` and `src/components/templates`: application composition.
- `src/styles`: tokens and cross-component layout rules.

Run `npm run check:local` for unit, type, lint and documentation checks, `npm run build` for production compilation, and the relevant browser or isolated backend checks from the [command reference](docs/development/commands.md).

## AI-assisted work and design

Start with [AGENTS.md](AGENTS.md). [CLAUDE.md](CLAUDE.md) and [GEMINI.md](GEMINI.md) route those tools to the same agreement. The [skill registry](docs/ai-engineering/skills-strategy.md) owns task-specific workflows. The [reference manifest](design/references/REFERENCE-MANIFEST.md) defines visual authority; browser renders are used for visual review. Figma is supporting reference material.
