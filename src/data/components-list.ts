import type { ComponentItem } from "@/types";

// Components shown on the homepage grid (subset of 35 total).
export const featuredComponents: ComponentItem[] = [
  { title: "Spotlight Logo", slug: "spotlight-logo", icon: "spotlight", isNew: true },
  { title: "Line Nav", slug: "line-nav", icon: "line-nav", isNew: true },
  { title: "Share Menu", slug: "share-menu", icon: "share", isNew: true },
  { title: "Testimonial 2", slug: "testimonial-2", icon: "testimonial", isNew: true },
  { title: "Logos Carousel", slug: "logos-carousel", icon: "carousel", isNew: true },
  { title: "Chevrons Up Down Icon", slug: "chevrons-up-down-icon", icon: "chevrons" },
  { title: "Mobius Loop Icon", slug: "mobius-loop-icon", icon: "infinity" },
  { title: "Spinning Circular Text", slug: "spinning-circular-text", icon: "circle" },
  { title: "Dot Grid Spotlight", slug: "dot-grid-spotlight", icon: "grid" },
  { title: "Icon Swap", slug: "icon-swap", icon: "swap" },
  { title: "Brand Assets Menu", slug: "brand-assets-menu", icon: "brand" },
  { title: "Fluid Gradient Text", slug: "fluid-gradient-text", icon: "gradient" },
];

export const componentsCount = 35;
