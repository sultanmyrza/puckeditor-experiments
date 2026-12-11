import type { Metadata } from "next";
import { PuckEditorShell } from "@/components/PuckEditorShell";

export const metadata: Metadata = {
  title: "Puck Custom — Puck UX Lab",
};

export default function PuckCustomPage() {
  return <PuckEditorShell variant="custom" />;
}
