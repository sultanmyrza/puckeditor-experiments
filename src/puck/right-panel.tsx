"use client";

import { useState, type ReactNode } from "react";
import { FieldTab, createUsePuck, type UiState } from "@puckeditor/core";
import { Plus, Trash2, Zap } from "lucide-react";
import type { customPuckConfig } from "./config";
import styles from "./right-panel.module.css";

const useCustomPuck = createUsePuck<typeof customPuckConfig>();

type InteractionTrigger = "onClick" | "onHover" | "onMount";
type InteractionAction = "navigate" | "showToast" | "toggleVisibility";

type InteractionRule = {
  id: string;
  trigger: InteractionTrigger;
  action: InteractionAction;
};

const TRIGGER_OPTIONS: { value: InteractionTrigger; label: string }[] = [
  { value: "onClick", label: "On Click" },
  { value: "onHover", label: "On Hover" },
  { value: "onMount", label: "On Mount" },
];

const ACTION_OPTIONS: { value: InteractionAction; label: string }[] = [
  { value: "navigate", label: "Navigate to URL" },
  { value: "showToast", label: "Show Toast" },
  { value: "toggleVisibility", label: "Toggle Visibility" },
];

function InteractionsPanel({
  itemSelector,
}: {
  itemSelector?: UiState["itemSelector"];
}) {
  const selectedItem = useCustomPuck((s) => s.selectedItem);
  const componentLabel = useCustomPuck((s) => {
    if (!s.selectedItem) return "Page";
    return (
      s.config.components[
        s.selectedItem.type as keyof typeof s.config.components
      ]?.label ?? s.selectedItem.type
    );
  });

  const targetKey = selectedItem?.props.id ?? "root";
  const [rulesByTarget, setRulesByTarget] = useState<
    Record<string, InteractionRule[]>
  >({});

  const rules = rulesByTarget[targetKey] ?? [];

  const handleAddRule = () => {
    const nextRule: InteractionRule = {
      id: `${targetKey}-${Date.now()}`,
      trigger: itemSelector ? "onClick" : "onMount",
      action: "showToast",
    };
    setRulesByTarget((prev) => ({
      ...prev,
      [targetKey]: [...(prev[targetKey] ?? []), nextRule],
    }));
  };

  const handleUpdateRule = (
    ruleId: string,
    patch: Partial<Pick<InteractionRule, "trigger" | "action">>,
  ) => {
    setRulesByTarget((prev) => ({
      ...prev,
      [targetKey]: (prev[targetKey] ?? []).map((rule) =>
        rule.id === ruleId ? { ...rule, ...patch } : rule,
      ),
    }));
  };

  const handleRemoveRule = (ruleId: string) => {
    setRulesByTarget((prev) => ({
      ...prev,
      [targetKey]: (prev[targetKey] ?? []).filter((rule) => rule.id !== ruleId),
    }));
  };

  return (
    <div className={styles.interactionsPanel}>
      <div className={styles.interactionsHeader}>
        <div className={styles.interactionsTarget}>
          <span>Target</span>
          <span className={styles.interactionsTargetBadge}>
            {componentLabel}
          </span>
        </div>
        <button
          type="button"
          className={styles.addButton}
          onClick={handleAddRule}
        >
          <Plus size={13} />
          Add
        </button>
      </div>

      {rules.length === 0 ? (
        <div className={styles.emptyState}>
          <Zap size={16} />
          <div className={styles.emptyStateTitle}>No interactions yet</div>
          <div>
            Attach triggers and actions to <strong>{componentLabel}</strong>{" "}
            without modifying Puck core.
          </div>
        </div>
      ) : (
        <div className={styles.interactionList}>
          {rules.map((rule, index) => (
            <div key={rule.id} className={styles.interactionCard}>
              <div className={styles.interactionCardTop}>
                <span className={styles.interactionLabel}>
                  <Zap size={12} />
                  Interaction {index + 1}
                </span>
                <button
                  type="button"
                  className={styles.deleteButton}
                  aria-label={`Remove interaction ${index + 1}`}
                  onClick={() => handleRemoveRule(rule.id)}
                >
                  <Trash2 size={13} />
                </button>
              </div>

              <label className={styles.fieldRow}>
                <span className={styles.fieldRowLabel}>When</span>
                <select
                  className={styles.selectInput}
                  value={rule.trigger}
                  onChange={(e) =>
                    handleUpdateRule(rule.id, {
                      trigger: e.target.value as InteractionTrigger,
                    })
                  }
                >
                  {TRIGGER_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className={styles.fieldRow}>
                <span className={styles.fieldRowLabel}>Do</span>
                <select
                  className={styles.selectInput}
                  value={rule.action}
                  onChange={(e) =>
                    handleUpdateRule(rule.id, {
                      action: e.target.value as InteractionAction,
                    })
                  }
                >
                  {ACTION_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function RightPanelFields({
  children,
  itemSelector,
}: {
  children: ReactNode;
  isLoading: boolean;
  itemSelector?: UiState["itemSelector"];
  fields: Partial<Record<string, ReactNode>>;
}) {
  return (
    <>
      <FieldTab label="Inspector" value="inspector">
        {children}
      </FieldTab>
      <FieldTab label="Interactions" value="interactions">
        <InteractionsPanel itemSelector={itemSelector} />
      </FieldTab>
    </>
  );
}
