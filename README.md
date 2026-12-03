![Bravo](public/screenshot.png)

# Bravo Design System
**v0.2.1**

[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](LICENSE)
[![Starter pack](https://img.shields.io/badge/starter--pack-green.svg)](docs/README.md)
[![Storybook](https://img.shields.io/badge/Storybook-online-ff4785.svg)](https://bravo.jcmartinez.net/)

A **free, public starter pack** for teams building design systems with AI agents.

You get structure, agent rules, sample tokens, React components, and Storybook so you can extend with your brand without wading through exhaustive content.

## Live resources

| Resource | Link |
|----------|------|
| **Storybook** | [bravo.jcmartinez.net](https://bravo.jcmartinez.net/) |
| **Figma** | [Bravo Demo](https://www.figma.com/design/ArGL69PcOZxU1vSAjdXz5b/Bravo-Demo?node-id=295-1715&t=MAIL4gZ3haEPzlTA-1) |

## Quick start

1. **Clone** this repository (or use it as a GitHub template).
2. Replace example values in **[tokens/](tokens/)** with your brand.
3. Customize **[docs/vision/](docs/vision/)** with your brand principles, voice, and writing rules.
4. Extend **[src/components/](src/components/)** (see Button and Badge) or ask your agent to generate new ones.
5. AI agents: start at **[AGENTS.md](AGENTS.md)**.
6. Optional — browse [Storybook online](https://bravo.jcmartinez.net/) or run it locally.

### Storybook (local)

```sh
npm install
npm run storybook
```

Rebuild CSS from tokens when you change JSON under `tokens/`:

```sh
npm run tokens:build
```

## Install as a dependency

Use the package from GitHub in another React project:

```sh
npm install github:jcmartinezma/bravo-design-system
```

Or pin a branch / tag / commit:

```sh
npm install github:jcmartinezma/bravo-design-system#main
```

### Styles

Import tokens (and optionally fonts and dark theme) once in your app entry:

```ts
import 'bravo-design-system/styles/tokens.css';
import 'bravo-design-system/styles/fonts.css';
// optional dark theme overrides
import 'bravo-design-system/styles/tokens.dark.css';
```

### Components

```tsx
import { Button, Badge } from 'bravo-design-system/components';

export function Example() {
  return (
    <>
      <Button label="Continue" appearance="primary" />
      <Badge label="New" tone="info" />
    </>
  );
}
```

Component CSS ships with each component import. Your bundler must resolve CSS side-effect imports (Vite, Webpack, and most React toolchains do by default).

### Icons and fonts

```ts
import { Search, ChevronDown } from 'bravo-design-system/icons';
```

Font files are available under `bravo-design-system/fonts/*` when you need them outside `fonts.css`.

## Who this is for

- **Design system leads** setting up a new system from scratch.
- **Designers and engineers** who want clear doc + token structure before full implementation.
- **Teams using Cursor or other AI agents** who need machine-readable conventions and human-readable context in one repo.

## What you get

- DTCG tokens, vision docs, and pattern guidelines
- React components (Button, Badge) with co-located specs
- Templates for guidelines and agent skills
- Governance rules
- Storybook for foundations and component previews ([online](https://bravo.jcmartinez.net/) or local)

## What "agentic" means

The repo is structured so agents can:

- Find authoritative answers without guessing.
- Generate tokens and components in Figma via MCP connections.
- Write and update files to fill gaps.
- Log unresolved issues to [decisions-backlog.md](docs/governance/decisions-backlog.md) instead of inventing conflicting rules.

## Repository map

| Path | Purpose |
|------|---------|
| [AGENTS.md](AGENTS.md) | Agent onboarding and read order (design system usage) |
| [CONTRIBUTING.md](CONTRIBUTING.md) | How to contribute |
| [docs/vision/](docs/vision/) | Principles, voice, tone, agent workflow |
| [docs/guidelines/](docs/guidelines/) | Pattern / guideline templates (includes [empty state example](docs/guidelines/example-empty-state.md)) |
| [docs/governance/](docs/governance/) | Contribution model, versioning (for *your* system), quality bar, [decisions backlog](docs/governance/decisions-backlog.md) |
| [tokens/](tokens/) | Example token values (DTCG JSON) |
| [src/components/](src/components/) | React components + specs ([Button](src/components/Button/spec.md), [Badge](src/components/Badge/spec.md)) |
| [src/styles/](src/styles/) | Generated token CSS and fonts stylesheet |
| [src/icons/](src/icons/) | Icon components |
| [src/stories/](src/stories/) | Storybook foundation stories |
| [.cursor/rules/](.cursor/rules/) | Cursor agent rules for extending the design system |
| [.cursor/skills/](.cursor/skills/) | Cursor agent skills |
| [.storybook/](.storybook/) | Storybook config |

## License

This project is licensed under the [GNU General Public License v3.0](LICENSE). Derivative works must remain open under GPL. If you need a permissive license for a commercial fork, relicense your fork explicitly.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Improvements to the starter template are welcome.
