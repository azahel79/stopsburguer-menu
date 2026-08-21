"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { MenuCategory } from "@/data/menu";
import { siteConfig } from "@/data/site-config";
import { ScrewCorners } from "@/components/ui/ScrewCorners";

type Props = {
  categories: MenuCategory[];
  activeId: string;
  onSelect: (id: string) => void;
};

/** Desktop fixed left navigation — hidden below the md breakpoint. */
export function SideNav({ categories, activeId, onSelect }: Props) {
  return (
    <nav className="fixed left-0 top-0 z-50 hidden h-full md:flex" aria-label="Categorías del menú">
      <div className="flex w-72 flex-col overflow-y-auto bg-surface-container-highest shadow-[8px_0_0_0_#000000] carbon-texture">
        <div className="flex flex-col items-center gap-3 px-6 pb-6 pt-8">
          <Image
            src={siteConfig.logo}
            alt={siteConfig.brandName}
            width={160}
            height={80}
            className="w-32 object-contain"
          />
          <h2 className="screws-container relative rounded border-2 border-primary bg-surface-container-low px-5 py-2 font-headline-md text-headline-md uppercase tracking-widest text-primary">
            Menú
            <ScrewCorners />
          </h2>
        </div>
        <div className="flex flex-1 flex-col gap-2 px-3 pb-8">
          {categories.map((category) => {
            const active = category.id === activeId;
            return (
              <motion.button
                key={category.id}
                type="button"
                onClick={() => onSelect(category.id)}
                aria-current={active ? "page" : undefined}
                whileTap={{ scale: 0.96 }}
                className={`category-edge-${category.id} flex items-center gap-4 rounded border-l-4 px-4 py-3 transition-colors ${
                  active
                    ? "bg-primary font-bold text-on-primary"
                    : "bg-surface-container text-on-surface hover:bg-surface-container-high"
                }`}
              >
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded bg-surface p-1.5">
                  <Image
                    src={category.heroIcon}
                    alt=""
                    width={36}
                    height={36}
                    className="h-full w-full object-contain"
                  />
                </span>
                <span className="font-label-xl text-label-xl">{category.shortTitle.toUpperCase()}</span>
              </motion.button>
            );
          })}
        </div>
      </div>
      <div className="hazard-stripe w-2" aria-hidden="true" />
    </nav>
  );
}
