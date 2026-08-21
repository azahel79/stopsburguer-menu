"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { Combo } from "@/data/menu";
import { ScrewCorners } from "@/components/ui/ScrewCorners";
import { PriceBadge } from "./PriceBadge";

export function ComboCard({ combo }: { combo: Combo }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="screws-container relative flex items-center justify-between border border-black bg-surface-container-low p-4 shadow-[2px_2px_0_0_#000000]"
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.35 }}
    >
      <div className="pr-4">
        <h4 className="font-headline-md text-headline-md text-on-surface">{combo.name}</h4>
        {combo.detail && (
          <p className="font-body-md text-body-md text-on-surface-variant">{combo.detail}</p>
        )}
      </div>
      <PriceBadge price={combo.price} />
      <ScrewCorners />
    </motion.div>
  );
}
