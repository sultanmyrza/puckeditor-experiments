# Demo: Right-panel Inspector & Interactions tabs

How far can Puck's right sidebar be customized using only official APIs? This demo builds on `demo/custom-design-tab` and adds top-level **Inspector** and **Interactions** tabs to the right panel on `/puck-custom` via `overrides.fields` and Puck's built-in `FieldTab`.

![Right sidebar with Inspector tab active showing Group fields](docs/screenshots/right-panel-inspector.png)

## What to try on `/puck-custom`

- **Inspector & Interactions tabs:** select any `Group`, `Text`, or the root page and switch between **Inspector** and **Interactions** in the right sidebar (also supports keyboard navigation via `ArrowLeft` / `ArrowRight` / `Home` / `End`).
- **Per-element Interactions prototype:** switch to **Interactions** and click **+ Add** to attach mock trigger/action rules (`On Click`, `On Hover`, `On Mount` → `Navigate to URL`, `Show Toast`, `Toggle Visibility`) scoped to the selected element.
- **Native field tab state:** active tab selection is backed by Puck's `ui.fieldTab` store state.

![Right sidebar with Interactions tab active showing the empty state](docs/screenshots/right-panel-interactions.png)

`/puck-default` is still there for comparison.

## What it found

`overrides.fields` + `FieldTab` gives you native tab styling, ARIA/keyboard navigation, and `ui.fieldTab` state with zero custom primitives, but hits three limits in `@puckeditor/core@0.24.2`:

- There is no right-sidebar override or right-side plugin slot (`<Sidebar position="right">` is hardcoded to `FieldSideBar`).
- The `SidebarSection` breadcrumb header sits *above* `overrides.fields`, so it can't be customized or scoped to a single tab.
- A single flat `<FieldTabs>` context wraps both `overrides.fields` and `Component.renderFields`, so `FieldTab` can't be nested for component-level sub-tabs inside `Inspector`.

- [Discussion / Feature request: customizing the right sidebar](docs/upstream/feat-right-sidebar-customization.md)

## Run it

```bash
npm install
npm run dev
```

Open <http://localhost:3000/puck-custom>. Edits are saved in `localStorage`; **Reset Sample** in the top bar restores the original page.
