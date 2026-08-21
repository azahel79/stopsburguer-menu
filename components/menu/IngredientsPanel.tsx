"use client";

import { motion, useReducedMotion } from "framer-motion";

export function IngredientsPanel({ ingredients }: { ingredients: string[] }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="mb-12 border border-outline-variant bg-surface-container p-6 text-center shadow-[4px_4px_0_0_rgba(0,0,0,1)] carbon-texture"
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.4 }}
    >
      <h3 className="mb-4 inline-block border-b border-outline-variant pb-2 font-label-xl text-label-xl tracking-widest text-secondary">
        INGREDIENTES
      </h3>
      <p className="font-body-lg text-body-lg leading-relaxed text-on-surface-variant">
        {ingredients.join(", ")}
      </p>
    </motion.div>
  );
}
