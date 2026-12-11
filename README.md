# Puck Customization Lab

A Next.js playground for exploring how far we can customize [`@puckeditor/core`](https://puckeditor.com) (MIT) **without diverging from Puck core**.

## Core Philosophy

- **Stay on official APIs:** Build customizations strictly through Puck's public extension points — no forks, patches, or internal hacks.
- **Upgrade-safe by default:** Avoid replacing core editor primitives (e.g., keeping built-in outline drag-and-drop instead of reimplementing the tree) so we continue receiving upstream features, bug fixes, and performance/accessibility improvements without breaking our customizations.
- **Upstream-first on limits:** When a desired UX hits a limitation in core, document the finding and open an upstream feature request, bug report, or discussion with a clean reproduction rather than diverging.

## Branch Strategy

- `main` — Clean baseline and shared repository conventions.
- `demo/*` — Minimal, stable branches kept as shareable demos or reproductions for upstream issues, feature requests, or discussions.
- `experiments/*` — Customization experiments and prototypes (easy to iterate on, promote, or discard).

## Documentation Structure

All research notes, experiment ideas, and upstream drafts live under `docs/`:

```text
docs/
├── analysis/        # API deep-dives, UX comparisons, and findings
├── experiments/     # Future customization ideas and plans
└── upstream/        # Drafts for puckeditor/puck (feature requests, bug reports, discussions)
```

## Getting Started

```bash
npm install
npm run dev
```
