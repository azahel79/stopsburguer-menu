"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import NumberFlow from "@number-flow/react";

type Props = {
  price: number;
  size?: "sm" | "md";
};

/**
 * The single canonical price treatment for the whole app: Alert Red,
 * octagonal "stop sign" cut. Replaces the 6 different badge styles found
 * across the Stitch export (see plan normalization #1).
 *
 * Counts up from 0 the first time it scrolls into view, and gives a small
 * "sticker peel" on tap.
 */
export function PriceBadge({ price, size = "md" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [displayPrice, setDisplayPrice] = useState(0);

  useEffect(() => {
    if (inView) setDisplayPrice(price);
  }, [inView, price]);

  const sizeClasses =
    size === "sm"
      ? "px-3 py-1 font-headline-md text-body-lg"
      : "px-3 py-1 font-headline-md text-headline-md";

  return (
    <motion.div
      ref={ref}
      whileTap={{ scale: 0.94, rotate: -3 }}
      transition={{ type: "spring", stiffness: 420, damping: 18 }}
      className={`price-badge-stop flex-shrink-0 cursor-default border-2 border-black bg-price text-center text-on-price ${sizeClasses}`}
    >
      <span aria-hidden="true">
        $<NumberFlow value={displayPrice} locales="es-MX" willChange aria-hidden="true" />
      </span>
      <span className="sr-only">{price} pesos</span>
    </motion.div>
  );
}
