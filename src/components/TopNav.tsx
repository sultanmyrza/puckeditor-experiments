"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { RotateCcw } from "lucide-react";
import styles from "./TopNav.module.css";

const NAV_ITEMS = [
  { href: "/puck-default", label: "Default" },
  { href: "/puck-legacy", label: "Legacy" },
  { href: "/puck-custom", label: "Custom" },
  { href: "/preview", label: "Preview" },
];

type TopNavProps = {
  onReset?: () => void;
};

export function TopNav({ onReset }: TopNavProps) {
  const pathname = usePathname();

  return (
    <nav className={styles.nav} aria-label="Puck UX Experiment Navigation">
      <div className={styles.left}>
        <Link href="/" className={styles.brand}>
          Puck UX Lab
        </Link>
        {/* Standard anchors ensure Puck's iframe tears down cleanly between editor routes */}
        <div className={styles.links}>
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`${styles.link} ${isActive ? styles.linkActive : ""}`}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </div>

      {onReset ? (
        <div className={styles.right}>
          <button
            type="button"
            onClick={onReset}
            className={styles.resetButton}
            title="Reset page data to the default nested Group + Text sample"
          >
            <RotateCcw size={13} />
            Reset Sample
          </button>
        </div>
      ) : null}
    </nav>
  );
}
