"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { Render, type Data } from "@puckeditor/core";
import { puckConfig, type PuckComponentProps } from "@/puck/config";
import {
  initialData,
  loadPuckData,
  resetPuckData,
} from "@/puck/initial-data";
import { TopNav } from "./TopNav";

const emptySubscribe = () => () => {};

export function PreviewClient() {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const [resetData, setResetData] = useState<Data<PuckComponentProps> | null>(
    null,
  );

  const data = useMemo(() => {
    if (resetData) {
      return resetData;
    }
    if (!isClient) {
      return initialData;
    }
    return loadPuckData();
  }, [isClient, resetData]);

  const handleReset = () => {
    const fresh = resetPuckData();
    setResetData(fresh);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <TopNav onReset={handleReset} />
      <main style={{ flex: 1, backgroundColor: "#ffffff" }}>
        {isClient ? (
          <Render config={puckConfig} data={data} />
        ) : (
          <div
            style={{
              padding: "24px",
              color: "#64748b",
              fontSize: "14px",
            }}
          >
            Loading preview...
          </div>
        )}
      </main>
    </div>
  );
}
