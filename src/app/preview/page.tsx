import type { Metadata } from "next";
import { PreviewClient } from "@/components/PreviewClient";

export const metadata: Metadata = {
  title: "Preview — Puck UX Lab",
};

export default function PreviewPage() {
  return <PreviewClient />;
}
