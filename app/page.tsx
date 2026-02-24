import { microbes } from "@/data/microbes";
import MicrobeExplorer from "@/components/MicrobeExplorer/MicrobeExplorer";
import styles from "./page.module.scss";

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.headerIcon}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="3" />
              <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
            </svg>
          </div>
          <div>
            <h1 className={styles.headerTitle}>Skin Microbiome Explorer</h1>
            <p className={styles.headerSubtitle}>
              Bacteria &amp; fungi found on human skin
            </p>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <MicrobeExplorer microbes={microbes} />
      </main>
    </div>
  );
}
