import type { Microbe } from "@/types/microbe";
import styles from "./MicrobeCard.module.scss";

interface MicrobeCardProps {
  microbe: Microbe;
}

const typeClass = {
  bacteria: styles.typeBacteria,
  fungi: styles.typeFungi,
} as const;

const typeLabel = {
  bacteria: "Bacteria",
  fungi: "Fungi",
} as const;

const roleClass = {
  beneficial: styles.roleBeneficial,
  neutral: styles.roleNeutral,
  pathogenic: styles.rolePathogenic,
} as const;

const roleLabel = {
  beneficial: "Beneficial",
  neutral: "Neutral",
  pathogenic: "Pathogenic",
} as const;

export default function MicrobeCard({ microbe }: MicrobeCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <h2 className={styles.name}>{microbe.name}</h2>
        <span className={`${styles.typeBadge} ${typeClass[microbe.type]}`}>
          {typeLabel[microbe.type]}
        </span>
      </div>

      <p className={styles.description}>{microbe.description}</p>

      <div className={styles.footer}>
        <div className={styles.abundanceBlock}>
          <div className={styles.abundanceHeader}>
            <span className={styles.abundanceLabel}>Relative abundance</span>
            <span className={styles.abundanceValue}>{microbe.abundance}%</span>
          </div>
          <div
            className={styles.bar}
            role="progressbar"
            aria-valuenow={microbe.abundance}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Abundance: ${microbe.abundance}%`}
          >
            <div
              className={styles.barFill}
              style={{ width: `${microbe.abundance}%` }}
            />
          </div>
        </div>
        <span className={`${styles.roleBadge} ${roleClass[microbe.role]}`}>
          <span className={styles.dot} />
          {roleLabel[microbe.role]}
        </span>
      </div>
    </article>
  );
}
