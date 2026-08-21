"use client";

import { motion, useReducedMotion } from "framer-motion";

export function SectionHeading({ title }: { title: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="mb-6 flex items-center gap-4"
      initial={reduceMotion ? false : { opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
    >
      <h2 className="border-l-8 border-secondary bg-surface-container px-4 py-2 font-headline-lg text-headline-lg-mobile uppercase text-secondary shadow-[4px_4px_0_0_rgba(0,0,0,1)] md:text-headline-lg">
        {title}
      </h2>
      <div className="h-1 flex-grow bg-outline-variant" />
    </motion.div>
  );
}
