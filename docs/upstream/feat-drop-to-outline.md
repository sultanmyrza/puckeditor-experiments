# Feature Request: Support dragging blocks from `Puck.Components` directly into `Puck.Outline`

## Summary

Allow dragging a component from `Puck.Components` and dropping it directly into `Puck.Outline` (onto a container's `slot` or between sibling items in the tree), similar to the Elements Tree workflow in Bubble, Webflow, and Figma.

## Motivation

We are building a Bubble-like layout experience on top of `@puckeditor/core` where users compose pages using nested flex containers (`Group` with `direction`, `alignItems`, `justifyContent`, `gap`, and a recursive `slot`) and leaf components (`Text`).

In our custom sidebar (`/puck-custom`), we combine `Puck.Outline` (top, resizable) and `Puck.Components` (bottom, resizable) in a single **Design** tab (inspired by the discussion in `puckeditor/puck#1959`). Having both visible simultaneously makes the next natural gesture obvious: **dragging a block from the Blocks list directly into a specific `Group` or position in the Outline tree**.

When working with deeply nested, tightly spaced, or empty flex containers on the canvas, canvas-only drop targeting can be finicky:
- It is hard to drop a block into a specific nesting level when multiple `Group` boundaries overlap.
- It is much faster and more predictable to drop a `Text` or `Group` block directly onto a target `Group` node (or between two children) in `Puck.Outline`.

## Current Behavior

- Dragging a block from `Puck.Components` only highlights and accepts drop targets inside the canvas (`Puck.Preview`).
- Hovering over `Puck.Outline` while dragging a block from `Puck.Components` does not expose any drop targets or insertion indicators.

## Expected Behavior

- While dragging a block from `Puck.Components` over `Puck.Outline`:
  - Valid container/slot nodes (respecting `slot.allow` / `slot.disallow`) highlight as drop targets.
  - Dropping onto a container inserts the new block into its `slot` (or between sibling items when hovering over an insertion line).
  - (Bonus) Supporting drag-and-drop reordering/reparenting of existing items directly inside `Puck.Outline` would further complete the tree-editing UX.

## Reproducible Branch

This repository's `demo/merge-block-and-outline` branch provides a minimal reproduction comparing three Puck sidebar configurations using the exact same `Group` + `Text` blocks:

### Setup

```bash
git checkout demo/merge-block-and-outline
npm install
npm run dev
```

### Routes to Try

- `/puck-custom` — Single **Design** tab with a resizable split: `Puck.Outline` on top and `Puck.Components` below (`src/puck/plugins.tsx`).
- `/puck-default` — Default Puck Plugin Rail (`Blocks` and `Outline` in separate tabs).
- `/puck-legacy` — Official `legacySideBarPlugin()` stacked sidebar.

### Steps to Reproduce

1. Open `/puck-custom`.
2. In the left **Design** panel, see the nested `Group` / `Text` tree in `Puck.Outline` (top) and the `Group` / `Text` blocks in `Puck.Components` (bottom).
3. Drag `Text` or `Group` from the bottom `Puck.Components` pane upward over the `Puck.Outline` tree.
4. Observe that `Puck.Outline` does not accept the drop; the block can only be dropped onto the canvas.

### Key Files

- `src/puck/config.tsx` — Nestable flex `Group` (`type: "slot"`, `allow: ["Group", "Text"]`) and inline-editable `Text`.
- `src/puck/plugins.tsx` — `FieldsOutlinePlugin` with resizable `Puck.Outline` + `Puck.Components` split.
- `src/components/PuckEditorShell.tsx` — Shared editor shell for all 3 variants.

## Environment

- `@puckeditor/core`: `0.24.2`
- `next`: `16.5.1`
- `react`: `19.3.1`
