# Feature Request: Support dynamic item labels & customization in `Puck.Outline` (`getLabel` or `overrides.outlineItem`)

## Summary

Add a first-class way to customize how individual items are labeled and rendered inside `Puck.Outline`—for example via a component-level `getLabel?: (props) => string` callback and/or an `overrides.outlineItem` override—so tree rows can display concise dynamic context like `Text (My Heading...)` along with component-type icons.

## Motivation

When building complex nested layouts (such as Bubble-like flex `Group` trees with many `Text` blocks), `Puck.Outline` currently displays the same static component label for every instance:

```text
Group
  Text
  Group
    Text
    Text
    Text
  Group
    Group
      Text
      Text
```

In `@puckeditor/core@0.24.2`, `buildLayerNode` computes every row's label strictly from `config.components[componentType]?.label ?? componentType`, and `overrides.outline` only wraps the outer Outline container rather than individual rows.

With dynamic per-instance labels (truncated with an ellipsis when long) and optional icons—similar to Bubble's Elements Tree—the same tree becomes immediately scannable:

```text
Group (Column)
  T Text (Bubble-like Flex Layou...)
  Group (Row)
    T Text (Left item)
    T Text (Center item)
    T Text (Right item)
```

## Why We Don't Want to Replace `Puck.Outline`

Technically, a custom Elements Tree *can* already be built using only public Puck APIs (`usePuck` to read `appState.data` / `selectedItem`, plus `dispatch({ type: "setUi", ui: { itemSelector } })` for click-to-select), which would let us render `Text (My Heading...)` with ellipsis truncation, element icons (`T` / container icon), and a `Search elements` input.

However, taking that route means **giving up `Puck.Outline` altogether**:
- We lose `Puck.Outline`'s built-in drag-and-drop tree reordering, expand/collapse state, hover synchronization, and virtualization.
- Maintaining a custom tree diverges from core Puck, so our implementation would miss future upstream bug fixes, accessibility improvements, and new Outline features.

We want to stay 100% Puck-compliant and keep using `Puck.Outline` directly.

## Proposed API Options

Either (or both) of these small additions would solve this cleanly without replacing `Puck.Outline`:

### Option A: Component-level `getLabel` (minimal API)

```tsx
const config: Config = {
  components: {
    Text: {
      label: "Text",
      getLabel: (props) =>
        props.text ? `Text (${props.text})` : "Text",
      // ...
    },
  },
};
```

`Puck.Outline` (and optionally `ActionBar` / breadcrumbs) could fall back to `label ?? componentType`, and CSS `text-overflow: ellipsis` handles truncation cleanly.

### Option B: `overrides.outlineItem` (maximum flexibility, consistent with `overrides.drawerItem`)

```tsx
overrides={{
  outlineItem: ({ children, item, componentType, isSelected }) => {
    // Render custom icon + truncated dynamic label while preserving
    // Puck.Outline's native selection, expand/collapse, hover sync, and DnD
  },
}}
```

## Reproducible Branch

The `demo/merge-block-and-outline` branch in this repository demonstrates the nested `Group` + `Text` tree in `/puck-custom`, `/puck-default`, and `/puck-legacy`:

```bash
git checkout demo/merge-block-and-outline
npm install
npm run dev
```

## Environment

- `@puckeditor/core`: `0.24.2`
- `next`: `16.5.1`
- `react`: `19.3.1`
