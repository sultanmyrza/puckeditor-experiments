"use client";

import {
  useRef,
  useState,
  type ChangeEvent,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import {
  Puck,
  createUsePuck,
  type Overrides,
  type Plugin,
  type UiState,
} from "@puckeditor/core";
import {
  Box,
  Database,
  Pencil,
  Search,
  SquareDashed,
  Type,
  X,
} from "lucide-react";
import type { customPuckConfig } from "./config";
import { RightPanelFields } from "./right-panel";
import styles from "./plugins.module.css";

const SPLIT_STORAGE_KEY = "puck-custom-split-ratio:v1";
const DEFAULT_RATIO = 0.45;
const MIN_RATIO = 0.15;
const MAX_RATIO = 0.85;

const useCustomPuck = createUsePuck<typeof customPuckConfig>();

function clampRatio(value: number): number {
  return Math.min(MAX_RATIO, Math.max(MIN_RATIO, value));
}

function loadSavedRatio(): number {
  if (typeof window === "undefined") {
    return DEFAULT_RATIO;
  }
  try {
    const raw = window.localStorage.getItem(SPLIT_STORAGE_KEY);
    if (!raw) return DEFAULT_RATIO;
    const parsed = Number.parseFloat(raw);
    if (Number.isFinite(parsed)) {
      return clampRatio(parsed);
    }
  } catch {
    // Ignore storage errors
  }
  return DEFAULT_RATIO;
}

function saveRatio(ratio: number): void {
  if (typeof window === "undefined") {
    return;
  }
  try {
    window.localStorage.setItem(SPLIT_STORAGE_KEY, ratio.toFixed(4));
  } catch {
    // Ignore storage errors
  }
}

function getBlockIcon(name: string) {
  switch (name) {
    case "Text":
      return <Type size={15} className={styles.compactDrawerIcon} />;
    case "Group":
      return <SquareDashed size={15} className={styles.compactDrawerIcon} />;
    default:
      return <Box size={15} className={styles.compactDrawerIcon} />;
  }
}

function CompactDrawerItem({ name }: { name: string }) {
  const label = useCustomPuck(
    (s) =>
      s.config.components[name as keyof typeof s.config.components]?.label ??
      name,
  );

  return (
    <div className={styles.compactDrawerItem}>
      {getBlockIcon(name)}
      <span className={styles.compactDrawerLabel}>{label}</span>
    </div>
  );
}

export const customEditorOverrides: Partial<Overrides<typeof customPuckConfig>> =
  {
    drawerItem: ({ name }) => <CompactDrawerItem name={name} />,
    fields: (props) => <RightPanelFields {...props} />,
  };

function ResizableDesignPanel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [outlineRatio, setOutlineRatio] = useState<number>(loadSavedRatio);
  const [isDragging, setIsDragging] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [hasMatches, setHasMatches] = useState(true);

  const config = useCustomPuck((s) => s.config);
  const dispatch = useCustomPuck((s) => s.dispatch);

  const applySearchFilter = (nextQuery: string) => {
    setSearchQuery(nextQuery);
    const trimmed = nextQuery.trim().toLowerCase();
    const categories = config.categories ?? {};
    const nextComponentList: UiState["componentList"] = {};
    let totalMatched = 0;

    for (const [categoryKey, category] of Object.entries(categories)) {
      const allComponents = (category.components ?? []) as string[];
      const filtered = trimmed
        ? allComponents.filter((compName) => {
            const label =
              config.components[compName as keyof typeof config.components]
                ?.label ?? compName;
            return (
              compName.toLowerCase().includes(trimmed) ||
              label.toLowerCase().includes(trimmed)
            );
          })
        : allComponents;

      totalMatched += filtered.length;
      nextComponentList[categoryKey] = {
        title: category.title,
        components: filtered,
        visible: filtered.length > 0,
        expanded: trimmed ? true : category.defaultExpanded ?? true,
      };
    }

    // Prevent filtered-out components from falling back into the "Other" category
    nextComponentList.other = { visible: false };

    setHasMatches(totalMatched > 0 || trimmed.length === 0);
    dispatch({
      type: "setUi",
      ui: { componentList: nextComponentList },
    });
  };

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    applySearchFilter(event.target.value);
  };

  const updateFromClientY = (clientY: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    if (rect.height <= 0) return;
    const nextRatio = clampRatio((clientY - rect.top) / rect.height);
    setOutlineRatio(nextRatio);
    saveRatio(nextRatio);
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
    updateFromClientY(event.clientY);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientY(event.clientY);
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    setIsDragging(false);
  };

  const handleDoubleClick = () => {
    setOutlineRatio(DEFAULT_RATIO);
    saveRatio(DEFAULT_RATIO);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      const next = clampRatio(outlineRatio - 0.05);
      setOutlineRatio(next);
      saveRatio(next);
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      const next = clampRatio(outlineRatio + 0.05);
      setOutlineRatio(next);
      saveRatio(next);
    }
  };

  return (
    <div ref={containerRef} className={styles.panel}>
      <div
        className={styles.outlinePane}
        style={{ flex: `0 0 ${(outlineRatio * 100).toFixed(2)}%` }}
      >
        <Puck.Outline />
      </div>

      <div
        role="separator"
        aria-orientation="horizontal"
        aria-label="Resize outline and blocks panels"
        aria-valuenow={Math.round(outlineRatio * 100)}
        aria-valuemin={Math.round(MIN_RATIO * 100)}
        aria-valuemax={Math.round(MAX_RATIO * 100)}
        tabIndex={0}
        title="Drag to resize (double-click to reset)"
        className={`${styles.divider} ${isDragging ? styles.dividerDragging : ""}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onDoubleClick={handleDoubleClick}
        onKeyDown={handleKeyDown}
      />

      <div className={styles.blocksPane}>
        <div className={styles.searchBar}>
          <Search size={14} className={styles.searchIcon} />
          <input
            type="text"
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder="Search blocks"
            aria-label="Search blocks"
            className={styles.searchInput}
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => applySearchFilter("")}
              aria-label="Clear search"
              className={styles.clearButton}
            >
              <X size={13} />
            </button>
          ) : null}
        </div>
        <div className={styles.blocksScroll}>
          {hasMatches ? (
            <Puck.Components />
          ) : (
            <div className={styles.emptySearch}>
              No blocks matching &ldquo;{searchQuery}&rdquo;
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export const FieldsOutlinePlugin: Plugin = {
  name: "blocks", // Overrides the default blocks plugin
  icon: <Pencil />,
  label: "Design",
  render: () => <ResizableDesignPanel />,
};

export const DataPlugin: Plugin = {
  name: "data",
  icon: <Database />,
  label: "Data",
  render: () => (
    <div className={styles.placeholderPanel}>
      <div className={styles.placeholderHeader}>
        <Database size={16} />
        <span>Data</span>
      </div>
      <p className={styles.placeholderText}>
        Data management, data types, and collections will live here.
      </p>
    </div>
  ),
};

// Hide the redundant built-in outline tab on desktop so /puck-custom has a single combined tab
export const hideOutlinePlugin = {
  name: "outline",
  render: () => <></>,
  mobileOnly: true,
} as Plugin;
