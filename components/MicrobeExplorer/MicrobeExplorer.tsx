"use client";

import { useMemo, useState } from "react";
import type { FilterType, SortOrder, Microbe } from "@/types/microbe";
import FilterBar from "../FilterBar/FilterBar";
import SortControl from "../SortControl/SortControl";
import MicrobeList from "../MicrobeList/MicrobeList";
import styles from "./MicrobeExplorer.module.scss";

interface MicrobeExplorerProps {
  microbes: Microbe[];
}

export default function MicrobeExplorer({ microbes }: MicrobeExplorerProps) {
  const [filter, setFilter] = useState<FilterType>("all");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");

  const displayed = useMemo(() => {
    const filtered =
      filter === "all" ? microbes : microbes.filter((m) => m.type === filter);

    return [...filtered].sort((a, b) =>
      sortOrder === "desc"
        ? b.abundance - a.abundance
        : a.abundance - b.abundance
    );
  }, [microbes, filter, sortOrder]);

  return (
    <div className={styles.explorer}>
      <div className={styles.controls}>
        <FilterBar current={filter} onChange={setFilter} />
        <SortControl order={sortOrder} onChange={setSortOrder} />
      </div>

      <p className={styles.summary}>
        Showing <strong>{displayed.length}</strong> of{" "}
        <strong>{microbes.length}</strong> organisms
        {filter !== "all" && (
          <>
            {" "}
            &mdash; <span style={{ textTransform: "capitalize" }}>{filter}</span> only
          </>
        )}
      </p>

      <MicrobeList microbes={displayed} />
    </div>
  );
}
