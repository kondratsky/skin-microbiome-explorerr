"use client";

import type { SortOrder } from "@/types/microbe";
import styles from "./SortControl.module.scss";

interface SortControlProps {
  order: SortOrder;
  onChange: (order: SortOrder) => void;
}

export default function SortControl({ order, onChange }: SortControlProps) {
  return (
    <div className={styles.wrapper}>
      <span className={styles.label}>Sort by abundance:</span>
      <button
        onClick={() => onChange(order === "desc" ? "asc" : "desc")}
        className={styles.btn}
        aria-label={`Sort ${order === "desc" ? "ascending" : "descending"}`}
      >
        {order === "desc" ? (
          <>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <polyline points="19 12 12 19 5 12" />
            </svg>
            High → Low
          </>
        ) : (
          <>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="12" y1="19" x2="12" y2="5" />
              <polyline points="5 12 12 5 19 12" />
            </svg>
            Low → High
          </>
        )}
      </button>
    </div>
  );
}
