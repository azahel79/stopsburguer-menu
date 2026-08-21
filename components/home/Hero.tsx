"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { siteConfig } from "@/data/site-config";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};

const logoIn: Variants = {
  hidden: { opacity: 0, scale: 0.9, y: 16 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 130, damping: 16 },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      className="hero-glow flex flex-col items-center px-margin-mobile pb-16 pt-16 text-center md:pt-24"
      initial={reduceMotion ? false : "hidden"}
      animate="visible"
      variants={container}
    >
      <motion.div variants={logoIn} className="mb-10 w-full max-w-md">
        <motion.div
          animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
          transition={{ duration: 3.2, delay: 0.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image
            src={siteConfig.logo}
            alt={siteConfig.brandName}
            width={480}
            height={240}
            className="w-full object-contain"
            priority
          />
        </motion.div>
      </motion.div>

      <motion.div
        variants={fadeUp}
        className="mb-4 flex items-center gap-3 rounded border border-outline-variant bg-surface-container-low px-4 py-2"
      >
        <span className="material-symbols-outlined text-primary">schedule</span>
        <span className="font-label-md text-label-md tracking-widest text-on-surface">
          {siteConfig.hours}
        </span>
      </motion.div>

      <motion.div
        variants={fadeUp}
        className="mb-10 flex items-center gap-3 rounded border border-outline-variant bg-surface-container-low px-4 py-2"
      >
        <span className="material-symbols-outlined text-primary">location_on</span>
        <span className="font-label-md text-label-md tracking-widest text-on-surface">
          {siteConfig.address}
        </span>
      </motion.div>

      <motion.a
        href="#menu"
        variants={fadeUp}
        whileHover={{ y: -2 }}
        whileTap={{ x: 4, y: 4, boxShadow: "none" }}
        transition={{ type: "spring", stiffness: 500, damping: 24 }}
        className="flex items-center gap-3 border-2 border-black bg-primary px-10 py-4 font-headline-md text-headline-md text-on-primary shadow-[4px_4px_0_0_#000000]"
      >
        VER MENÚ
        <span className="material-symbols-outlined">arrow_forward</span>
      </motion.a>
    </motion.section>
  );
}
