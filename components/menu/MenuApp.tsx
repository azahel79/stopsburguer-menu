"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperInstance } from "swiper";
import { menuCategories } from "@/data/menu";
import { TopAppBar } from "@/components/layout/TopAppBar";
import { BottomDock } from "@/components/layout/BottomDock";
import { SideNav } from "@/components/layout/SideNav";
import { HazardStripe } from "@/components/layout/HazardStripe";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { Hero } from "@/components/home/Hero";
import { Footer } from "@/components/home/Footer";
import { CategoryPage } from "./CategoryPage";

/**
 * Top-level app shell. Owns which category is active so the TopAppBar
 * counter, the SideNav highlight, and the Swiper deck all stay in sync —
 * one source of truth instead of hardcoded per-screen text.
 */
export function MenuApp() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [swiperInstance, setSwiperInstance] = useState<SwiperInstance | null>(null);
  const [showTopBar, setShowTopBar] = useState(false);
  const menuStartRef = useRef<HTMLDivElement>(null);

  const activeCategory = menuCategories[activeIndex];

  // The header stays off the hero entirely and only appears once the user
  // has actually scrolled into the menu section.
  useEffect(() => {
    const sentinel = menuStartRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => setShowTopBar(entry.boundingClientRect.top <= 0),
      { threshold: 0 },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  const goToCategory = (id: string) => {
    const index = menuCategories.findIndex((category) => category.id === id);
    if (index === -1) return;
    swiperInstance?.slideTo(index);
    setActiveIndex(index);
    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-background metal-texture">
      <SmoothScroll />
      <AnimatePresence>
        {showTopBar && (
          <TopAppBar
            key="top-app-bar"
            categoryTitle={activeCategory.shortTitle}
            index={activeIndex + 1}
            total={menuCategories.length}
          />
        )}
      </AnimatePresence>
      <SideNav categories={menuCategories} activeId={activeCategory.id} onSelect={goToCategory} />

      <div className="md:pl-[296px]">
        <Hero />

        <div ref={menuStartRef} />
        <main id="menu" className="scroll-mt-24">
          <HazardStripe edge="top" />
          <Swiper
            onSwiper={setSwiperInstance}
            onSlideChange={(instance) => setActiveIndex(instance.activeIndex)}
            spaceBetween={0}
            autoHeight
            data-lenis-prevent
          >
            {menuCategories.map((category) => (
              <SwiperSlide key={category.id}>
                <CategoryPage category={category} />
              </SwiperSlide>
            ))}
          </Swiper>
          <HazardStripe edge="bottom" />
        </main>

        <Footer />
      </div>

      <BottomDock />
    </div>
  );
}
