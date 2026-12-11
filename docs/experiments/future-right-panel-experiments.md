# Future Experiment: Customizing Puck's Right Panel Without Divergence

This note tracks future experiments for bringing Bubble.io's right-hand Properties Inspector UX into Puck while staying strictly on official `@puckeditor/core` APIs.

## Context

Bubble's right inspector organizes element properties into:
- A **dynamic selected-element header** (icon + element type + truncated content/name, e.g., `T Text My Heading Text`).
- **Tabs** across the top (`Visual`, `Interaction`, `Conditional`).
- **Collapsible sections** (`Content`, `Configure`, `Size`, `Layout`, `Spacing`).
- **Compact visual controls** (segmented toggles, alignment grids, inline px inputs).

With our current minimal blocks (`Group` has 4 fields, `Text` has 1 field), these aren't needed yet—they pay off once components accumulate richer layout, spacing, sizing, and styling properties.

## Official Puck v0.24.2 APIs to Explore in a Future Branch

1. **Dynamic Selected-Item Header (`overrides.fields` + `usePuck`)**
   - Render the selected component's icon and truncated summary (e.g., `T Text (My Heading...)` or `Group (Row)`) above the fields list without touching Puck's field rendering logic.
2. **Inspector Tabs (`FieldTab` inside `renderFields` or `overrides.fields`)**
   - Group fields into tabs such as `Layout`, `Appearance`, and `Content` using Puck's built-in `FieldTab` component.
3. **Collapsible Sections (`FieldGroup` & `FieldGroup.Item`)**
   - Group related fields (e.g., `Flex Layout`, `Spacing`, `Sizing`) with `collapsible`, `defaultExpanded`, `label`, and `icon`.
4. **Compact Visual Controls (`type: "custom"` fields)**
   - Replace verbose selects/radios (e.g., `direction`, `alignItems`, `justifyContent`) with Bubble-like compact icon button groups while keeping standard Puck field state and undo/redo history.

## Evaluation Criteria for Future Branches
- Keep all customizations inside official `ComponentConfig.renderFields`, `FieldGroup`, `FieldTab`, `overrides.fields`, and `type: "custom"` fields.
- Verify keyboard accessibility, undo/redo history, and zero breakage across Puck upgrades.
