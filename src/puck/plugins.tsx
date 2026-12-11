"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { Puck, legacySideBarPlugin, type Plugin } from "@puckeditor/core";
import { Pencil } from "lucide-react";
import styles from "./plugins.module.css";

const SPLIT_STORAGE_KEY = "puck-custom-split-ratio:v1";
const DEFAULT_RATIO = 0.45;
const MIN_RATIO = 0.15;
const MAX_RATIO = 0.85;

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

function ResizableDesignPanel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [outlineRatio, setOutlineRatio] = useState<number>(loadSavedRatio);
  const [isDragging, setIsDragging] = useState(false);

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
        <Puck.Components />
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

// Hide the redundant built-in outline tab on desktop so /puck-custom has a single combined tab
export const hideOutlinePlugin = {
  name: "outline",
  render: () => <></>,
  mobileOnly: true,
} as Plugin;

export const legacySideBar = legacySideBarPlugin();
