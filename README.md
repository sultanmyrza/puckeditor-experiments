# Demo: Bubble-style Design tab

How close can Puck's left panel get to Bubble's using only official APIs? This demo builds on `demo/merge-block-and-outline` and refines the combined **Design** tab on `/puck-custom`.

![Design tab with a nested outline, compact blocks, and a selected Text block](docs/screenshots/design-tab.png)

## What to try on `/puck-custom`

- **Compact blocks:** icon rows grouped under Visual Elements and Containers, still draggable onto the canvas.
- **Block search:** type in "Search blocks" to filter the list.
- **Resizable split:** drag the divider between Outline and the blocks, or double-click it to reset.
- **Full-screen canvas:** uses Puck's `_experimentalFullScreenCanvas`.
- **Data tab:** a placeholder only.

![Searching for "gro" leaves only the Group block](docs/screenshots/block-search.png)

`/puck-default` and `/puck-legacy` are still there for comparison.

## What it found

The panel itself needs only `config.categories`, `overrides.drawerItem`, and a plugin. Outline rows are the limit: their labels can't be customized per item, so every text block reads "Text".

- [Bubble UX vs. Puck API analysis](docs/analysis/bubble-ux-puck-api-analysis.md)
- [Feature request: customizable outline items](docs/upstream/feat-outline-item-customization.md)

## Run it

```bash
npm install
npm run dev
```

Open <http://localhost:3000/puck-custom>. Edits are saved in `localStorage`; **Reset Sample** in the top bar restores the original page.
