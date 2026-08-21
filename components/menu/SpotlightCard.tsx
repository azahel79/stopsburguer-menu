"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { Spotlight } from "@/data/menu";
import { ScrewCorners } from "@/components/ui/ScrewCorners";
import { PriceBadge } from "./PriceBadge";

/**
 * Highlights the single priciest dish in a category with a photo — kept to
 * one per category on purpose, not a general gallery. The photos are
 * temporary stock placeholders (see data/menu.ts) until real product
 * photography exists.
 */
export function SpotlightCard({ spotlight }: { spotlight: Spotlight }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="screws-container relative mb-12 overflow-hidden border-2 border-primary bg-surface-container-low shadow-[6px_6px_0_0_rgba(0,0,0,1)]"
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.4 }}
    >
      <div className="relative h-48 w-full sm:h-64">
        <Image
          src={spotlight.photo}
          alt={spotlight.name}
          fill
          sizes="(max-width: 768px) 100vw, 640px"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low via-transparent to-transparent" />
      </div>
      <div className="flex items-center justify-between gap-3 p-4">
        <div>
          <span className="mb-1 block font-label-md text-label-md uppercase tracking-widest text-primary">
            Lo más pedido
          </span>
          <h3 className="font-headline-md text-headline-md text-on-surface">{spotlight.name}</h3>
        </div>
        <PriceBadge price={spotlight.price} />
      </div>
      <ScrewCorners />
    </motion.div>
  );
}
