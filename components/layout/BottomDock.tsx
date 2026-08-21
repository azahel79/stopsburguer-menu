"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/data/site-config";

/**
 * Mobile fixed action bar. Normalized to a single set of 3 actions
 * (Llamar / Ubicación / WhatsApp) — the Stitch export had this drifting
 * between screens (Hamburguesas swapped WhatsApp for a "Menu" button, one
 * pizza variant had 4 items instead of 3).
 */
export function BottomDock() {
  return (
    <nav
      className="fixed bottom-0 left-0 z-50 flex h-20 w-full items-center justify-around border-t-4 border-primary bg-surface-container px-4 pb-2 shadow-[0_-4px_0_0_#000000] hazard-stripe md:hidden"
      aria-label="Acciones rápidas"
    >
      <motion.a
        href={siteConfig.phoneHref}
        whileTap={{ scale: 0.92 }}
        className="mx-1 my-2 flex h-14 w-full items-center justify-center rounded-xl border border-outline-variant bg-surface-container-low text-on-surface-variant hover:brightness-110"
      >
        <span className="material-symbols-outlined">call</span>
        <span className="sr-only">Llamar</span>
      </motion.a>
      <motion.a
        href="#"
        whileTap={{ scale: 0.92 }}
        className="mx-1 my-2 flex h-14 w-full flex-col items-center justify-center rounded-xl border border-outline-variant bg-surface-container-low text-on-surface-variant hover:brightness-110"
      >
        <span className="material-symbols-outlined">location_on</span>
        <span className="mt-1 font-label-md text-label-md">UBICACIÓN</span>
      </motion.a>
      <motion.a
        href={siteConfig.whatsappHref}
        target="_blank"
        rel="noreferrer"
        whileTap={{ scale: 0.92 }}
        className="mx-1 my-2 flex h-14 w-full flex-col items-center justify-center rounded-xl border border-outline-variant bg-surface-container-low text-on-surface-variant hover:brightness-110"
      >
        <span className="material-symbols-outlined">chat</span>
        <span className="mt-1 font-label-md text-label-md">WHATSAPP</span>
      </motion.a>
    </nav>
  );
}
