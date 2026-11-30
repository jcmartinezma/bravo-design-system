# Contributing

Thank you for helping improve the Bravo Design System starter. Contributions cover docs, tokens, agent rules, and React components.

## Quick links

- [Documentation hub](docs/README.md)
- [Contribution model](docs/governance/contribution-model.md)
- [Quality bar](docs/governance/quality-bar.md)
- [Decisions backlog](docs/governance/decisions-backlog.md)

## Ways to contribute

### Fix or clarify documentation

Small typos and clarifications are welcome.

### Add a component spec

1. Copy [src/components/_template/](src/components/_template/) to `src/components/YourComponent/`.
2. Fill `metadata.json` and every section of `spec.md`, especially **Accessibility**.
3. Add a row to the Components table in [docs/README.md](docs/README.md).
4. If shipping React code, follow an existing component (Button/Badge) and export from `src/components/index.ts`.

### Add a guideline

1. Copy [docs/guidelines/_template.md](docs/guidelines/_template.md) to `docs/guidelines/your-guideline.md`.
2. Reference existing or planned components in the Composition table.
3. Add a row to the Guidelines table in [docs/README.md](docs/README.md).

### Improve vision or tokens

Edit files in `docs/vision/` or `tokens/`. Keep language beginner-friendly. Link related docs. Run `npm run tokens:build` after token JSON changes.

### Log open issues

Add entries to [docs/governance/decisions-backlog.md](docs/governance/decisions-backlog.md) when you find gaps — agents should do this too.

## Agent-assisted work

If an AI agent helped draft your contribution:

- You are responsible for reviewing accuracy and accessibility.
- Do not merge conflicting or invented guidelines.

## License

By contributing, you agree that your contributions will be licensed under the same [GPL-3.0](LICENSE) license as the project.

## Questions

Open a GitHub issue for larger changes (structure, licensing, or direction) before making significant contributions.
