"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { PriceTier } from "@/data/menu";
import { ScrewCorners } from "@/components/ui/ScrewCorners";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardIn: Variants = {
  hidden: { opacity: 0, scale: 0.9, y: 12 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 260, damping: 20 },
  },
};

/** Size/portion grid — Pizza Grande's ingredient tiers, Chicken Zone portions. */
export function TierGrid({ tiers }: { tiers: PriceTier[] }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="mb-12 grid grid-cols-2 gap-gutter md:grid-cols-4"
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={container}
    >
      {tiers.map((tier) => (
        <motion.div
          key={tier.label}
          variants={cardIn}
          className={`screws-container relative flex h-full flex-col items-center justify-center border border-black bg-surface-container-high p-4 text-center shadow-[0_4px_0_0_#000000] ${
            tier.note ? "border-t-4 border-t-price" : ""
          }`}
        >
          <span className="mb-2 font-label-xl text-label-xl leading-tight text-on-surface">
            {tier.label}
          </span>
          {tier.note && (
            <span className="mb-2 font-label-md text-label-md text-outline">
              {tier.note.toUpperCase()}
            </span>
          )}
          <div className="mt-auto rounded-sm border-2 border-black bg-primary px-4 py-1 font-headline-lg text-headline-md text-on-primary">
            ${tier.price}
          </div>
          <ScrewCorners />
        </motion.div>
      ))}
    </motion.div>
  );
}
