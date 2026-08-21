import { siteConfig } from "@/data/site-config";
import { HazardStripe } from "@/components/layout/HazardStripe";

export function Footer() {
  return (
    <footer className="mt-8 pb-24 md:pb-8">
      <HazardStripe edge="top" />
      <div className="bg-surface p-8 text-center">
        <p className="font-label-xl text-label-xl uppercase text-primary">{siteConfig.brandName}</p>
        <p className="mt-2 font-label-md text-label-md text-on-surface-variant">
          © {new Date().getFullYear()} {siteConfig.brandName}
        </p>
      </div>
      <HazardStripe edge="bottom" />
    </footer>
  );
}
