import type { Metadata } from "next";
import { PuckEditorShell } from "@/components/PuckEditorShell";

export const metadata: Metadata = {
  title: "Puck Legacy Sidebar — Puck UX Lab",
};

export default function PuckLegacyPage() {
  return <PuckEditorShell variant="legacy" />;
}
