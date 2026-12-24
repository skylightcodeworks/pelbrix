import { pelbrixBrand, pelbrixMegaMenus, pelbrixNavLinks } from "./navigation";
import { pelbrixHeroMeta, pelbrixServices } from "./services";
import { pelbrixTracks } from "./tracks";
export { pelbrixFooterContent } from "./footer";
export type {
  FooterColumnData,
  FooterLinkItem,
  PelbrixFooterContent,
} from "./footer";

export function toSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export * from "./navigation";
export * from "./tracks";
export * from "./services";
export * from "./timeline";
export * from "./audits";

export const pelbrixContent = {
  brand: pelbrixBrand,
  nav: {
    links: pelbrixNavLinks,
  },
  hero: {
    ...pelbrixTracks.core,
    headlineLine1: pelbrixTracks.core.headlineLines[0],
    headlineLine2: pelbrixTracks.core.headlineLines[1],
    metrics: pelbrixHeroMeta.metrics,
    origins: pelbrixHeroMeta.origins,
    scrollCue: pelbrixHeroMeta.scrollCue,
    scrollTarget: pelbrixHeroMeta.scrollTarget,
  },
  services: pelbrixServices,
  megaMenus: pelbrixMegaMenus,
} as const;