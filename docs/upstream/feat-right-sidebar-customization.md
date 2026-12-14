# Discussion / Feature Request: Customizing the right sidebar without replacing Puck's layout

## Summary

We'd like to explore ways to customize Puck's right sidebar—such as adding top-level tabs/panels (e.g., `Inspector`, `Interactions`, `Comments`) or adjusting the right sidebar header—while keeping Puck's built-in resizable `Sidebar`, `Puck.Fields`, and per-component `FieldTab` sub-tabs intact.

## Current Structure & Limitations

In `@puckeditor/core@0.24.2`, the desktop right sidebar renders `FieldSideBar` directly:

```text
<Sidebar position="right">          ← resizable width (ui.rightSideBarWidth), toggleable (ui.rightSideBarVisible)
  <SidebarSection showBreadcrumbs>  ← Breadcrumbs + selected component label (or "Page")
    <Puck.Fields>
      <FieldTabs>                   ← Built-in tab context backed by ui.fieldTab
        <overrides.fields>          ← Editor-wide wrapper ({ children, fields, itemSelector, isLoading })
          <Component.renderFields>  ← Per-component field layout ({ fields })
```

When building richer inspector UIs (similar to Bubble, Webflow, or Figma), we ran into three friction points:

1. **No right-sidebar extension point:** Unlike the left sidebar (which has the Plugin Rail and custom `plugins`), `<Sidebar position="right">` has no override or plugin slot. `fieldsPlugin({ desktopSideBar: "left" })` moves Fields to the left rail, which hides the right sidebar altogether.
2. **Breadcrumb header sits outside `overrides.fields`:** `SidebarSection` (breadcrumbs + selected component label) renders *above* `overrides.fields`, so it can't be customized (e.g., icon + truncated item summary) or scoped to a specific top-level tab.
3. **Single flat `FieldTabs` context:** Because `<FieldTabs>` wraps both `overrides.fields` and `Component.renderFields`, using `<FieldTab>` in both places merges everything into one tab bar instead of separating top-level panel tabs (e.g., `Inspector` | `Interactions`) from per-component sub-tabs (e.g., `Content` | `Layout`).

## Example

Here is a small prototype built with `overrides.fields` + `FieldTab` showing top-level `Inspector` and `Interactions` tabs in the right sidebar (notice how the `Group > Group` breadcrumb header stays above the tabs, and `FieldTab` can't be nested again inside `Inspector`):

![Right sidebar with Inspector tab active showing Group fields](../screenshots/right-panel-inspector.png)

![Right sidebar with Interactions tab active showing empty interactions state](../screenshots/right-panel-interactions.png)

## Why We're Trying to Avoid `<Puck>{children}</Puck>`

Replacing the full layout via `<Puck>{children}</Puck>` is possible today, but it means reimplementing Puck's header, sidebar resize handles, plugin rail, and mobile panel—which diverges from core and makes it harder to stay aligned with upstream fixes and accessibility improvements.

## Possible Directions (Open for Discussion)

We're not tied to a specific API and would love input on what fits Puck's architecture best. A few directions that come to mind:

- **A right-sidebar override** (similar in spirit to `overrides.header` / `overrides.fields`) that keeps `<Sidebar position="right">` managed by Puck while letting consumers wrap or customize `FieldSideBar`.
- **Extending `Plugin` to support the right sidebar** (similar to the left Plugin Rail or `fieldsPlugin`'s `desktopSideBar` option) so plugins can appear as top-level right-sidebar panels alongside `Fields`.
- **Smaller incremental hooks**, such as allowing `FieldTab` scopes to nest cleanly, customizing the fields header/breadcrumbs, or supporting icons in `FieldTab`.

## Questions for Discussion

- Is right-sidebar extensibility something that aligns with Puck's direction, or is `<Puck>{children}</Puck>` the intended boundary for this level of customization?
- Between an override, right-side plugins, or a different pattern altogether, what would feel most idiomatic in Puck?
- Are others running into similar needs (e.g., `Interactions`, `Styles`, `Comments`, or custom inspector headers) in the right panel?

## Environment

- `@puckeditor/core`: `0.24.2`
- `next`: `16.5.1`
- `react`: `19.3.1`
