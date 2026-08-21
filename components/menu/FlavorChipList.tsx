"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.025 } },
};

const chipIn: Variants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.25 } },
};

export function FlavorChipList({ flavors }: { flavors: string[] }) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="mb-12 border border-outline-variant bg-surface-container p-6 text-center shadow-[4px_4px_0_0_rgba(0,0,0,1)] carbon-texture">
      <h3 className="mb-4 inline-block border-b border-outline-variant pb-2 font-label-xl text-label-xl tracking-widest text-secondary">
        SABORES
      </h3>
      <motion.div
        className="flex flex-wrap justify-center gap-2"
        initial={reduceMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={container}
      >
        {flavors.map((flavor) => (
          <motion.span
            key={flavor}
            variants={chipIn}
            className="rounded-full border border-black bg-surface-container-low px-3 py-1 font-label-md text-label-md uppercase text-on-surface-variant"
          >
            {flavor}
          </motion.span>
        ))}
      </motion.div>
    </div>
  );
}
