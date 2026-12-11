import Link from "next/link";
import { TopNav } from "@/components/TopNav";
import styles from "./page.module.css";

const VARIANTS = [
  {
    href: "/puck-default",
    badge: "Default",
    title: "Puck Default",
    description:
      "Standard Puck v0.24 editor with the modern Plugin Rail separating Blocks and Outline tabs.",
  },
  {
    href: "/puck-legacy",
    badge: "Plugin",
    title: "Puck Legacy Sidebar",
    description:
      "Uses legacySideBarPlugin() to hide the Plugin Rail and restore the classic stacked Components + Outline sidebar.",
  },
  {
    href: "/puck-custom",
    badge: "Custom",
    title: "Puck Custom",
    description:
      "Single 'Design' sidebar tab using FieldsOutlinePlugin, stacking Puck.Outline on top and Puck.Components below.",
  },
  {
    href: "/preview",
    badge: "Render",
    title: "Live Preview",
    description:
      "Renders the shared saved layout using Puck's <Render /> component without editor chrome.",
  },
];

export default function HomePage() {
  return (
    <div className={styles.wrapper}>
      <TopNav />
      <main className={styles.main}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>Bubble-like Flex Layout Experiment</p>
          <h1 className={styles.title}>Puck Editor UX Lab</h1>
          <p className={styles.subtitle}>
            Compare three Puck sidebar configurations using the exact same{" "}
            <code>Group</code> (flex row/column, align, justify, gap) and{" "}
            <code>Text</code> blocks. All routes share one{" "}
            <code>localStorage</code> document so edits carry over as you
            switch.
          </p>
        </header>

        <section className={styles.grid} aria-label="Editor variants">
          {VARIANTS.map((variant) => (
            <Link key={variant.href} href={variant.href} className={styles.card}>
              <div className={styles.cardTop}>
                <span className={styles.badge}>{variant.badge}</span>
                <span className={styles.path}>{variant.href}</span>
              </div>
              <h2 className={styles.cardTitle}>{variant.title}</h2>
              <p className={styles.cardDescription}>{variant.description}</p>
            </Link>
          ))}
        </section>
      </main>
    </div>
  );
}
