"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { MenuCategory } from "@/data/menu";
import { ScrewCorners } from "@/components/ui/ScrewCorners";
import { TierGrid } from "./TierGrid";
import { IngredientsPanel } from "./IngredientsPanel";
import { FlavorChipList } from "./FlavorChipList";
import { SectionHeading } from "./SectionHeading";
import { MenuItemRow } from "./MenuItemRow";
import { ComboCard } from "./ComboCard";
import { SpotlightCard } from "./SpotlightCard";

export function CategoryPage({ category }: { category: MenuCategory }) {
  const reduceMotion = useReducedMotion();

  return (
    <div className={`category-bg-${category.id}`}>
      <div className="mx-auto max-w-4xl px-margin-mobile py-8 md:px-margin-desktop">
        <div className="relative mb-12 flex flex-col items-center justify-center text-center">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: -24, scale: 0.85 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ type: "spring", stiffness: 200, damping: 16 }}
          >
            <Image
              src={category.heroIcon}
              alt=""
              width={192}
              height={192}
              className="mb-4 h-48 w-48 object-contain"
              priority
            />
          </motion.div>
          <motion.h2
            className="screws-container relative rounded border-2 border-primary bg-surface-container-low px-8 py-4 font-headline-xl text-headline-lg-mobile uppercase tracking-widest text-primary drop-shadow-[0_4px_0_rgba(0,0,0,1)] md:text-headline-xl"
            initial={reduceMotion ? false : { opacity: 0, y: -16, rotate: -3 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
          >
            {category.title}
            <ScrewCorners />
          </motion.h2>
          {category.intro && (
            <p className="mt-4 max-w-xl font-body-lg text-body-lg text-on-surface-variant">
              {category.intro}
            </p>
          )}
        </div>

        {category.spotlight && <SpotlightCard spotlight={category.spotlight} />}

        {category.tiers && <TierGrid tiers={category.tiers} />}
        {category.ingredients && <IngredientsPanel ingredients={category.ingredients} />}

        {category.note && category.kind !== "combo-grid" && (
          <p className="-mt-8 mb-12 text-center font-body-md text-body-md italic text-on-surface-variant">
            {category.note}
          </p>
        )}

        {category.flavors && <FlavorChipList flavors={category.flavors} />}

        {category.items && category.items.length > 0 && (
          <div className="mb-12 grid grid-cols-1 gap-4 md:grid-cols-2">
            {category.items.map((item) => (
              <MenuItemRow key={item.name} item={item} />
            ))}
          </div>
        )}

        {category.subsections?.map((sub) => (
          <section key={sub.title} className="mb-12">
            <SectionHeading title={sub.title} />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {sub.items.map((item) => (
                <MenuItemRow key={item.name} item={item} />
              ))}
            </div>
          </section>
        ))}

        {category.combos && (
          <div className="mb-8 grid grid-cols-1 gap-3 md:grid-cols-2">
            {category.combos.map((combo, i) => (
              <ComboCard key={`${combo.name}-${i}`} combo={combo} />
            ))}
          </div>
        )}

        {category.kind === "combo-grid" && category.note && (
          <p className="border-2 border-black bg-price px-4 py-2 text-center font-label-md text-label-md uppercase text-on-price">
            {category.note}
          </p>
        )}
      </div>
    </div>
  );
}
