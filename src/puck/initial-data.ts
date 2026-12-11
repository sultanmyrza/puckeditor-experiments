import type { Data } from "@puckeditor/core";
import type { PuckComponentProps } from "./config";

export const STORAGE_KEY = "puck-bubble-ux-data:v1";

export const initialData: Data<PuckComponentProps> = {
  root: {
    props: {},
  },
  content: [
    {
      type: "Group",
      props: {
        id: "group-page-root",
        direction: "column",
        alignItems: "stretch",
        justifyContent: "flex-start",
        gap: 20,
        content: [
          {
            type: "Text",
            props: {
              id: "text-title",
              text: "Bubble-like Flex Layout Playground",
            },
          },
          {
            type: "Group",
            props: {
              id: "group-toolbar-row",
              direction: "row",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
              content: [
                {
                  type: "Text",
                  props: {
                    id: "text-row-left",
                    text: "Left item",
                  },
                },
                {
                  type: "Text",
                  props: {
                    id: "text-row-center",
                    text: "Center item",
                  },
                },
                {
                  type: "Text",
                  props: {
                    id: "text-row-right",
                    text: "Right item",
                  },
                },
              ],
            },
          },
          {
            type: "Group",
            props: {
              id: "group-columns-row",
              direction: "row",
              alignItems: "flex-start",
              justifyContent: "flex-start",
              gap: 24,
              content: [
                {
                  type: "Group",
                  props: {
                    id: "group-col-a",
                    direction: "column",
                    alignItems: "flex-start",
                    justifyContent: "flex-start",
                    gap: 8,
                    content: [
                      {
                        type: "Text",
                        props: {
                          id: "text-col-a-1",
                          text: "Column A — Title",
                        },
                      },
                      {
                        type: "Text",
                        props: {
                          id: "text-col-a-2",
                          text: "Click any Group to toggle Row/Column, Align, Justify, and Gap.",
                        },
                      },
                    ],
                  },
                },
                {
                  type: "Group",
                  props: {
                    id: "group-col-b",
                    direction: "column",
                    alignItems: "flex-start",
                    justifyContent: "flex-start",
                    gap: 8,
                    content: [
                      {
                        type: "Text",
                        props: {
                          id: "text-col-b-1",
                          text: "Column B — Title",
                        },
                      },
                      {
                        type: "Text",
                        props: {
                          id: "text-col-b-2",
                          text: "Drag Text or nested Group blocks between containers.",
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
};

export function loadPuckData(): Data<PuckComponentProps> {
  if (typeof window === "undefined") {
    return initialData;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return initialData;
    }
    const parsed = JSON.parse(raw) as Data<PuckComponentProps>;
    if (parsed && Array.isArray(parsed.content)) {
      return parsed;
    }
  } catch {
    // Fall back to sample data if localStorage is unavailable or corrupted
  }

  return initialData;
}

export function savePuckData(data: Data<PuckComponentProps>): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function resetPuckData(): Data<PuckComponentProps> {
  if (typeof window !== "undefined") {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }
  return structuredClone(initialData);
}
