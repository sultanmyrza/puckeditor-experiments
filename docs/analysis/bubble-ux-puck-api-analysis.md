# Bubble-like UX Analysis in Puck (`@puckeditor/core` v0.24.2)

This document captures how Bubble.io editor UX patterns map to official, zero-divergence APIs in `@puckeditor/core` v0.24.2, and where upstream gaps currently exist.

## Capability Matrix

| Bubble UX Pattern | Puck Compliance | Official Puck API | Notes |
|---|---|---|---|
| **Compact Blocks list with icons** | 100% Native | `overrides.drawerItem` | Customizes the visual row inside `Puck.Components` while preserving native drag-and-drop and permissions. (`overrides.componentItem` is deprecated in favor of `overrides.drawerItem`.) |
| **Categorized collapsible block sections** (`Visual Elements`, `Containers`) | 100% Native | `config.categories` | Supports `title`, `components`, `visible`, and `defaultExpanded`. |
| **Block search / filter** | 100% Native | `Drawer` + `Drawer.Item` | Official exported primitives allow filtering visible blocks by query while retaining native drag-to-canvas. |
| **Single combined sidebar tab (`Design`)** | 100% Native | `Plugin` overriding `name: "blocks"` + `ui.plugin.current` | Combine `Puck.Outline` and `Puck.Components` inside a resizable split pane. |
| **Resizable Outline + Blocks split** | 100% Native | Custom React container inside `Plugin.render` | Keeps `Puck.Outline` bounded and scrollable so large trees never push `Puck.Components` off-screen. |
| **Right inspector tabs** (`Visual`, `Layout`, etc.) | 100% Native | `FieldTab` inside `renderFields` or `overrides.fields` | Built-in v0.24 tab component for organizing component fields. |
| **Collapsible inspector sections** (`Content`, `Layout`, `Spacing`) | 100% Native | `FieldGroup` & `FieldGroup.Item` | Built-in collapsible sections (`label`, `icon`, `collapsible`, `defaultExpanded`). |
| **Dynamic inspector header** (`T Text (My Heading...)`) | 100% Native | `overrides.fields` + `usePuck` | Displays selected item icon and truncated prop summary above the fields panel. |
| **Dynamic canvas selection pill** (`T Text My Heading...`) | 100% Native | `overrides.actionBar` + `usePuck` | Customizes the floating canvas action bar while keeping `dragHandle`, `parentAction`, and `children`. |
| **Dynamic Outline item labels & icons** (`Text (My Heading...)`) | Upstream Gap | None in `Puck.Outline` | `buildLayerNode` hardcodes `config.components[type].label ?? type`. `overrides.outline` only wraps the outer container; no `outlineItem` override or per-instance `getLabel(props)` exists. |
| **Drag from Blocks directly into Outline** | Upstream Gap | None in `Puck.Outline` | `Puck.Components` only drops into canvas `Slot`/`DropZone` targets, not into `Puck.Outline` nodes. |

## Detailed Notes on Upstream Gaps

### 1. Dynamic Outline Labels (`Puck.Outline`)
In `@puckeditor/core@0.24.2`, `Puck.Outline` computes each row's label statically via:
```ts
const label = config.components[componentType]?.label ?? componentType;
```
While a custom Elements Tree can be built using only public Puck APIs (`usePuck`, `dispatch({ type: "setUi", ui: { itemSelector } })`), doing so replaces `Puck.Outline` completely—forfeiting built-in tree drag-to-reorder, virtualization, hover sync, and future upstream fixes.

See [docs/upstream/feat-outline-item-customization.md](../upstream/feat-outline-item-customization.md) for the upstream feature request.

### 2. Dragging Blocks Directly into Outline
See [docs/upstream/feat-drop-to-outline.md](../upstream/feat-drop-to-outline.md) for the upstream feature request and `demo/merge-block-and-outline` reproduction steps.

## Principles for This Project
- Prefer official Puck APIs (`config.categories`, `overrides.drawerItem`, `overrides.fields`, `overrides.actionBar`, `FieldGroup`, `FieldTab`, `Plugin`) over replacing core Puck subcomponents.
- Keep `Puck.Outline` intact so we inherit upstream DnD, accessibility, and performance improvements automatically.
