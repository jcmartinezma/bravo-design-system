---
name: component-create
description: >-
  Creates a new design-system component folder from src/components/_template/
  (metadata.json + spec.md), filled with Figma identification. Usage, variants,
  and accessibility live in spec.md. Use when the user asks to add, create, or
  scaffold a component spec from Figma or from scratch.
---

# Create a component spec

Scaffold **one folder** under `src/components/{PascalCase}/`. Do not invent extra components. Do not build the Figma component unless the user asked for that separately.

## Folder contract

```
src/components/{Name}/
├── metadata.json    # Figma IDs + short description / page
└── spec.md          # Human spec (purpose, variants, a11y, tokens, Figma mapping)
```

Copy **both** files from `src/components/_template/`. Skip folders whose names start with `_`.

Worked examples: `src/components/Button/`, `src/components/Badge/`.

React implementation (`Name.tsx`, CSS, stories) is separate — follow an existing component if the user asked for code.

## Steps

1. Ask for a **PascalCase** folder name if missing. Do not overwrite an existing folder.
2. Copy `_template/metadata.json` and `_template/spec.md` into the new folder.
3. If the user has a Figma URL or selection, load Figma MCP skills (`figma-use`) and fill `identification`:
   - `name`, `nodeId`, `componentKey`, `fileKey` (and `assetId` / `libraryKey` when present)
4. Fill `metadata.description`, `path`, and `page` from Figma and the user.
5. Fill every section of `spec.md` (patterns, anti-patterns, variants, **Accessibility**). Use token **names**, not raw hex/px. Do not invent product rules.
6. Add a row in [docs/README.md](../../../docs/README.md).
7. Export from [src/components/index.ts](../../../src/components/index.ts) when shipping React code.
8. Point the user at Storybook (`npm run storybook` or https://bravo.jcmartinez.net/) if a story exists.

## Do not

- Publish `_template` as a component.
- Create a loose `src/components/{name}.md` (always a folder).
- Write the design back into Figma (use **component-sync** only to validate).
- Add npm packages unless the user asked.
