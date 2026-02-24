import type { Microbe } from "@/types/microbe";
import MicrobeCard from "../MicrobeCard/MicrobeCard";
import styles from "./MicrobeList.module.scss";

interface MicrobeListProps {
  microbes: Microbe[];
}

export default function MicrobeList({ microbes }: MicrobeListProps) {
  if (microbes.length === 0) {
    return (
      <div className={styles.empty}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="48"
          height="48"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={styles.emptyIcon}
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <p className={styles.emptyTitle}>No organisms found</p>
        <p className={styles.emptyHint}>Try adjusting your filters.</p>
      </div>
    );
  }

  return (
    <section
      aria-label="Microorganism list"
      aria-live="polite"
      className={styles.grid}
    >
      {microbes.map((microbe) => (
        <MicrobeCard key={microbe.id} microbe={microbe} />
      ))}
    </section>
  );
}
