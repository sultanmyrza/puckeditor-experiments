"use client";

import type { Config, Slot } from "@puckeditor/core";

export type FlexDirection = "row" | "column";
export type AlignItems = "stretch" | "flex-start" | "center" | "flex-end";
export type JustifyContent =
  | "flex-start"
  | "center"
  | "flex-end"
  | "space-between"
  | "space-around";

export type GroupProps = {
  direction: FlexDirection;
  alignItems: AlignItems;
  justifyContent: JustifyContent;
  gap: number;
  content: Slot;
};

export type TextProps = {
  text: string;
};

export type PuckComponentProps = {
  Group: GroupProps;
  Text: TextProps;
};

export const puckConfig: Config<PuckComponentProps> = {
  root: {
    render: ({ children }) => (
      <div
        style={{
          minHeight: "100%",
          padding: "24px",
          fontFamily: "var(--font-geist-sans), system-ui, -apple-system, sans-serif",
          color: "#111827",
          backgroundColor: "#ffffff",
        }}
      >
        {children}
      </div>
    ),
  },
  components: {
    Group: {
      label: "Group",
      inline: true,
      fields: {
        direction: {
          type: "radio",
          label: "Direction",
          options: [
            { label: "Row", value: "row" },
            { label: "Column", value: "column" },
          ],
        },
        alignItems: {
          type: "select",
          label: "Align Items",
          options: [
            { label: "Stretch", value: "stretch" },
            { label: "Start", value: "flex-start" },
            { label: "Center", value: "center" },
            { label: "End", value: "flex-end" },
          ],
        },
        justifyContent: {
          type: "select",
          label: "Justify Content",
          options: [
            { label: "Start", value: "flex-start" },
            { label: "Center", value: "center" },
            { label: "End", value: "flex-end" },
            { label: "Space Between", value: "space-between" },
            { label: "Space Around", value: "space-around" },
          ],
        },
        gap: {
          type: "number",
          label: "Gap (px)",
          min: 0,
        },
        content: {
          type: "slot",
          allow: ["Group", "Text"],
        },
      },
      defaultProps: {
        direction: "column",
        alignItems: "stretch",
        justifyContent: "flex-start",
        gap: 12,
        content: [],
      },
      render: ({
        direction,
        alignItems,
        justifyContent,
        gap,
        content: Content,
        puck,
      }) => {
        return (
          <Content
            ref={puck.dragRef}
            collisionAxis={direction === "row" ? "x" : "y"}
            minEmptyHeight={80}
            style={{
              display: "flex",
              flexDirection: direction,
              alignItems,
              justifyContent,
              gap: `${gap ?? 0}px`,
              ...(puck.isEditing
                ? {
                    outline: "1px dashed rgba(99, 102, 241, 0.35)",
                    outlineOffset: "-1px",
                    padding: "8px",
                  }
                : {}),
            }}
          />
        );
      },
    },
    Text: {
      label: "Text",
      inline: true,
      fields: {
        text: {
          type: "text",
          label: "Text",
          contentEditable: true,
        },
      },
      defaultProps: {
        text: "Text block",
      },
      render: ({ text, puck }) => {
        return <div ref={puck.dragRef}>{text}</div>;
      },
    },
  },
};

export const customPuckConfig: Config<PuckComponentProps> = {
  ...puckConfig,
  categories: {
    visual: {
      title: "Visual Elements",
      components: ["Text"],
      defaultExpanded: true,
    },
    containers: {
      title: "Containers",
      components: ["Group"],
      defaultExpanded: true,
    },
  },
};

