"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { MenuItem } from "@/data/menu";
import { ScrewCorners } from "@/components/ui/ScrewCorners";
import { PriceBadge } from "./PriceBadge";

export function MenuItemRow({ item }: { item: MenuItem }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="screws-container relative flex items-center justify-between border border-black bg-surface-container-low p-4 shadow-[2px_2px_0_0_#000000] transition-colors hover:bg-surface-container"
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.35 }}
    >
      <div className="pr-4">
        <h4
          className={`mb-1 flex items-center gap-1.5 font-label-xl text-label-xl uppercase ${
            item.featured ? "text-tertiary-container" : "text-on-surface"
          }`}
        >
          {item.name}
          {item.featured && (
            <span
              className="material-symbols-outlined text-lg text-primary"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-label="Favorito de la casa"
              title="Favorito de la casa"
            >
              star
            </span>
          )}
        </h4>
        {item.detail && (
          <p className="font-body-md text-body-md text-on-surface-variant">{item.detail}</p>
        )}
      </div>
      <PriceBadge price={item.price} />
      <ScrewCorners />
    </motion.div>
  );
}
