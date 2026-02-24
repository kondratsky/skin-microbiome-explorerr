"use client";

import type { FilterType } from "@/types/microbe";
import styles from "./FilterBar.module.scss";

interface FilterBarProps {
  current: FilterType;
  onChange: (filter: FilterType) => void;
}

const filters: { label: string; value: FilterType }[] = [
  { label: "All", value: "all" },
  { label: "Bacteria", value: "bacteria" },
  { label: "Fungi", value: "fungi" },
];

export default function FilterBar({ current, onChange }: FilterBarProps) {
  return (
    <div className={styles.group} role="group" aria-label="Filter by type">
      {filters.map(({ label, value }) => (
        <button
          key={value}
          onClick={() => onChange(value)}
          aria-pressed={current === value}
          className={`${styles.btn} ${current === value ? styles.active : ""}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
