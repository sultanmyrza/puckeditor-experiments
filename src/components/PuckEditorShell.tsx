"use client";

import "@puckeditor/core/puck.css";

import { useMemo, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { Puck, type Data, type Plugin, type UiState } from "@puckeditor/core";
import { puckConfig, type PuckComponentProps } from "@/puck/config";
import {
  initialData,
  loadPuckData,
  resetPuckData,
  savePuckData,
} from "@/puck/initial-data";
import {
  FieldsOutlinePlugin,
  hideOutlinePlugin,
  legacySideBar,
} from "@/puck/plugins";
import { TopNav } from "./TopNav";

export type EditorVariant = "default" | "legacy" | "custom";

const VARIANT_META: Record<
  EditorVariant,
  {
    headerTitle: string;
    headerPath: string;
    plugins?: Plugin[];
    ui?: Partial<UiState>;
  }
> = {
  default: {
    headerTitle: "Puck Default",
    headerPath: "/puck-default",
  },
  legacy: {
    headerTitle: "Puck Legacy Sidebar",
    headerPath: "/puck-legacy",
    plugins: [legacySideBar],
  },
  custom: {
    headerTitle: "Puck Custom (FieldsOutlinePlugin)",
    headerPath: "/puck-custom",
    plugins: [FieldsOutlinePlugin, hideOutlinePlugin],
    ui: {
      plugin: {
        current: "blocks",
      },
    },
  },
};

const emptySubscribe = () => () => {};

type PuckEditorShellProps = {
  variant: EditorVariant;
};

export function PuckEditorShell({ variant }: PuckEditorShellProps) {
  const router = useRouter();
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const [sessionKey, setSessionKey] = useState(0);
  const [resetData, setResetData] = useState<Data<PuckComponentProps> | null>(
    null,
  );

  const editorData = useMemo(() => {
    if (resetData) {
      return resetData;
    }
    if (!isClient) {
      return initialData;
    }
    return loadPuckData();
  }, [isClient, resetData]);

  const meta = VARIANT_META[variant];

  const handleReset = () => {
    const fresh = resetPuckData();
    setResetData(fresh);
    setSessionKey((prev) => prev + 1);
  };

  const handleChange = (data: Data<PuckComponentProps>) => {
    savePuckData(data);
  };

  const handlePublish = (data: Data<PuckComponentProps>) => {
    savePuckData(data);
    router.push("/preview");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      <TopNav onReset={handleReset} />
      {isClient ? (
        <Puck
          key={`${variant}-${sessionKey}`}
          config={puckConfig}
          data={editorData}
          plugins={meta.plugins}
          ui={meta.ui}
          headerTitle={meta.headerTitle}
          headerPath={meta.headerPath}
          height="calc(100vh - 44px)"
          onChange={handleChange}
          onPublish={handlePublish}
        />
      ) : (
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#64748b",
            fontSize: "14px",
          }}
        >
          Loading Puck editor...
        </div>
      )}
    </div>
  );
}
