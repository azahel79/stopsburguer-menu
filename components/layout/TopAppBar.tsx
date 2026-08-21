"use client";

import { AnimatePresence, motion } from "framer-motion";

type Props = {
  categoryTitle: string;
  /** 1-based index of the active category */
  index: number;
  total: number;
  onOpenCategories?: () => void;
  onOpenSearch?: () => void;
};

/**
 * Mobile sticky header. The "{CATEGORY} (X/08)" counter is always derived
 * from real props here — the Stitch export had this text hardcoded to
 * "PIZZA GRANDE (1/08)" on every single screen.
 */
export function TopAppBar({ categoryTitle, index, total, onOpenCategories, onOpenSearch }: Props) {
  const counter = `${categoryTitle.toUpperCase()} (${String(index).padStart(2, "0")}/${String(total).padStart(2, "0")})`;
  const progress = total > 0 ? index / total : 0;

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -24, opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed top-0 w-full z-50 flex flex-col pt-2 pb-3 px-margin-mobile metal-texture border-b-4 border-primary shadow-[0_4px_0_0_#000000] bg-surface md:hidden"
    >
      <div className="flex w-full items-center justify-between">
        <motion.button
          type="button"
          onClick={onOpenCategories}
          whileTap={{ scale: 0.85 }}
          className="flex items-center justify-center rounded p-2 text-primary transition-colors hover:bg-outline-variant"
          aria-label="Ver todas las categorías"
        >
          <span className="material-symbols-outlined text-3xl">grid_view</span>
        </motion.button>
        <div className="mx-2 flex-1 overflow-hidden text-center">
          <AnimatePresence mode="wait">
            <motion.h1
              key={counter}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.2 }}
              className="truncate font-headline-md text-headline-md tracking-tight text-primary"
            >
              {counter}
            </motion.h1>
          </AnimatePresence>
        </div>
        <motion.button
          type="button"
          onClick={onOpenSearch}
          whileTap={{ scale: 0.85 }}
          className="flex items-center justify-center rounded p-2 text-primary transition-colors hover:bg-outline-variant"
          aria-label="Buscar en el menú"
        >
          <span className="material-symbols-outlined text-3xl">search</span>
        </motion.button>
      </div>
      <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-surface-container-high" aria-hidden="true">
        <motion.div
          className="h-full origin-left rounded-full bg-primary"
          animate={{ scaleX: progress }}
          initial={false}
          transition={{ type: "spring", stiffness: 260, damping: 28 }}
          style={{ width: "100%" }}
        />
      </div>
    </motion.header>
  );
}
