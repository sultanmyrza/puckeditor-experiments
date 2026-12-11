import type { Metadata } from "next";
import { PuckEditorShell } from "@/components/PuckEditorShell";

export const metadata: Metadata = {
  title: "Puck Default — Puck UX Lab",
};

export default function PuckDefaultPage() {
  return <PuckEditorShell variant="default" />;
}
