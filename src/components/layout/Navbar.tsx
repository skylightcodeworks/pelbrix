"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

import {
  pelbrixContent,
  pelbrixMegaMenus,
  pelbrixTracks,
  type MegaMenuEntry,
  type TrackKey,
} from "@/content-data/pelbrix";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

type MenuKey = keyof typeof pelbrixMegaMenus;

interface NavbarProps {
  activeTrack: TrackKey;
  onSelectTrack: (track: TrackKey) => void;
}

export function Navbar({ activeTrack, onSelectTrack }: NavbarProps) {
  const { brand, nav } = pelbrixContent;
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);
  const [hoveredItem, setHoveredItem] = useState<MegaMenuEntry | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [popoverLeft, setPopoverLeft] = useState<number>(0);

  const headerRef = useRef<HTMLElement>(null);
  const navInnerRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef<Partial<Record<MenuKey, HTMLButtonElement | null>>>({});
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearCloseTimer = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const openWithHover = (key: MenuKey) => {
    clearCloseTimer();
    setOpenMenu(key);
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimeoutRef.current = setTimeout(() => {
      setOpenMenu(null);
    }, 140);
  };

  const updatePopoverPosition = useCallback(() => {
    if (!openMenu) return;
    const trigger = triggerRefs.current[openMenu];
    const container = navInnerRef.current;
    if (!trigger || !container) return;

    const triggerRect = trigger.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();
    const cardWidth = openMenu === "company" ? 360 : 384;
    const rawLeft = triggerRect.left - containerRect.left;
    const maxLeft = Math.max(16, containerRect.width - cardWidth - 16);
    const clampedLeft = Math.min(Math.max(16, rawLeft), maxLeft);

    setPopoverLeft(clampedLeft);
  }, [openMenu]);

  useLayoutEffect(() => {
    updatePopoverPosition();
  }, [updatePopoverPosition]);

  useEffect(() => {
    if (!openMenu) return;
    window.addEventListener("resize", updatePopoverPosition);
    return () => window.removeEventListener("resize", updatePopoverPosition);
  }, [openMenu, updatePopoverPosition]);

  useEffect(() => {
    if (!openMenu) {
      setHoveredItem(null);
      return;
    }
    setHoveredItem(pelbrixMegaMenus[openMenu].items[0] ?? null);
  }, [openMenu]);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      clearCloseTimer();
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const activeConfig = openMenu ? pelbrixMegaMenus[openMenu] : null;
  const previewItem = hoveredItem ?? activeConfig?.items[0] ?? null;

  return (
    <header
      ref={headerRef}
      onMouseEnter={clearCloseTimer}
      onMouseLeave={scheduleClose}
      className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md"
    >
      <div
        ref={navInnerRef}
        className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-6"
      >
        <Link
          href="/"
          onClick={() => {
            setOpenMenu(null);
            onSelectTrack("core");
          }}
          className="group flex items-baseline gap-2.5 transition-transform duration-200 ease-out hover:-translate-y-[1px]"
        >
          <span className="font-heading text-xl font-bold tracking-tight text-foreground transition-colors duration-200 group-hover:text-secondary-foreground">
            {brand.name}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground transition-colors duration-200 group-hover:text-foreground/80">
            {brand.suffix}
          </span>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex">
          {nav.links.map((item) => {
            if (item.label === "AI TRANSFORMATION") {
              return (
                <div
                  key="track-pill"
                  onMouseEnter={() => setOpenMenu(null)}
                  className="flex items-center rounded-full border border-border-strong bg-card/40 px-3 py-1 transition-colors duration-200 hover:border-primary/50"
                >
                  {(
                    [
                      {
                        key: "ai-transformation" as const,
                        href: "/marketings/ai-transformations",
                      },
                      {
                        key: "agentic-flow" as const,
                        href: "/marketings/agentic-flow",
                      },
                    ] as const
                  ).map(({ key: trackKey, href }, idx) => {
                    const track = pelbrixTracks[trackKey];
                    const isActive = activeTrack === trackKey;

                    return (
                      <Link
                        key={trackKey}
                        href={href}
                        onClick={() => {
                          setOpenMenu(null);
                          onSelectTrack(trackKey);
                        }}
                        className={`relative font-mono text-[11px] uppercase tracking-[0.14em] transition-all duration-200 ease-out ${
                          idx === 1 ? "ml-5" : ""
                        } ${
                          isActive
                            ? "text-foreground"
                            : "text-muted-foreground hover:-translate-y-[0.5px] hover:text-foreground"
                        }`}
                      >
                        {track.navLabel}
                        <span
                          className={`absolute inset-x-0 -bottom-1 h-[2px] origin-left bg-primary transition-transform duration-200 ease-out ${
                            isActive ? "scale-x-100" : "scale-x-0"
                          }`}
                        />
                      </Link>
                    );
                  })}
                </div>
              );
            }

            if (item.label === "AGENTIC FLOW") {
              return null;
            }

            const menuKey: MenuKey | null =
              item.label === "SERVICES"
                ? "services"
                : item.label === "INDUSTRIES"
                  ? "industries"
                  : item.label === "COMPANY"
                    ? "company"
                    : null;

            const isOpen = menuKey !== null && openMenu === menuKey;

            if (menuKey) {
              return (
                <button
                  key={item.label}
                  ref={(el) => {
                    triggerRefs.current[menuKey] = el;
                  }}
                  type="button"
                  aria-expanded={isOpen}
                  onMouseEnter={() => openWithHover(menuKey)}
                  onClick={() =>
                    setOpenMenu((prev) => (prev === menuKey ? null : menuKey))
                  }
                  className={`group relative inline-flex h-16 items-center gap-1 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors duration-200 ease-out ${
                    isOpen
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span className="transition-transform duration-200 ease-out group-hover:-translate-y-[1px]">
                    {item.label}
                  </span>
                  <ChevronDown
                    className={`h-3 w-3 transition-transform duration-200 ease-out ${
                      isOpen
                        ? "rotate-180 text-primary"
                        : "opacity-70 group-hover:translate-y-[1px] group-hover:opacity-100"
                    }`}
                  />
                  <span
                    className={`absolute inset-x-0 bottom-0 h-0.5 origin-left bg-primary transition-transform duration-200 ease-out ${
                      isOpen ? "scale-x-100" : "scale-x-0 group-hover:scale-x-50"
                    }`}
                  />
                </button>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                onMouseEnter={() => setOpenMenu(null)}
                onClick={() => setOpenMenu(null)}
                className="group relative inline-flex h-16 items-center font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground transition-colors duration-200 ease-out hover:text-foreground"
              >
                <span className="transition-transform duration-200 ease-out group-hover:-translate-y-[1px]">
                  {item.label}
                </span>
                <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-primary/70 transition-transform duration-200 ease-out group-hover:scale-x-100" />
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <Button
            asChild
            variant="outline"
            size="sm"
            className="rounded-sm border-border-strong bg-card/60 font-mono text-[11px] uppercase tracking-[0.14em] text-foreground transition-all duration-200 ease-out hover:-translate-y-[1px] hover:border-primary hover:bg-primary hover:text-primary-foreground hover:shadow-[0_6px_20px_rgba(99,91,255,0.28)]"
          >
            <Link href={brand.ctaHref} onClick={() => setOpenMenu(null)}>
              {brand.ctaLabel}
            </Link>
          </Button>
        </div>

        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <Button
              variant="outline"
              size="icon"
              className="border-border text-foreground transition-colors duration-200 hover:border-primary/60"
              aria-label="Open menu"
            >
              <Menu className="h-4 w-4" />
            </Button>
          </SheetTrigger>
          <SheetContent className="border-border bg-card text-card-foreground">
            <SheetHeader>
              <SheetTitle className="text-left font-heading text-foreground">
                {brand.name}
              </SheetTitle>
            </SheetHeader>
            <div className="mt-6 flex flex-col gap-3">
              {nav.links.map((item) => {
                if (
                  item.label === "AI TRANSFORMATION" ||
                  item.label === "AGENTIC FLOW"
                ) {
                  const trackKey: TrackKey =
                    item.label === "AI TRANSFORMATION"
                      ? "ai-transformation"
                      : "agentic-flow";

                  const href =
                    trackKey === "ai-transformation"
                      ? "/marketings/ai-transformations"
                      : "/marketings/agentic-flow";

                  return (
                    <Link
                      key={item.label}
                      href={href}
                      onClick={() => {
                        onSelectTrack(trackKey);
                        setMobileOpen(false);
                      }}
                      className="rounded-md border border-border bg-background/60 px-3 py-2.5 text-left font-mono text-xs uppercase tracking-[0.14em] text-foreground transition-all duration-200 ease-out hover:translate-x-1 hover:border-primary/60"
                    >
                      {item.label}
                    </Link>
                  );
                }

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-md border border-border bg-background/60 px-3 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-foreground transition-all duration-200 ease-out hover:translate-x-1 hover:border-primary/60"
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Button
                asChild
                className="mt-3 rounded-sm bg-primary font-mono text-xs uppercase tracking-[0.14em] text-primary-foreground transition-all duration-200 hover:opacity-95"
              >
                <Link
                  href={brand.ctaHref}
                  onClick={() => setMobileOpen(false)}
                >
                  {brand.ctaLabel}
                </Link>
              </Button>
            </div>
          </SheetContent>
        </Sheet>

        {/* Smooth animated mega-menu dropdown */}
        <AnimatePresence mode="wait">
          {activeConfig && (
            <motion.div
              key={activeConfig.id}
              initial={{ opacity: 0, y: -8, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.985 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              style={
                activeConfig.layout === "compact"
                  ? {
                      left: `${popoverLeft}px`,
                      width: `${openMenu === "company" ? 360 : 384}px`,
                    }
                  : undefined
              }
              className={
                activeConfig.layout === "compact"
                  ? "absolute top-full z-50 mt-2 origin-top rounded-xl border border-border-strong bg-card/98 p-6 shadow-2xl backdrop-blur-md"
                  : "fixed inset-x-0 top-16 z-50 origin-top border-t border-border bg-background/98 shadow-2xl backdrop-blur-md"
              }
            >
              {activeConfig.layout === "compact" ? (
                <div>
                  <div className="divide-y divide-border/70">
                    {activeConfig.items.map((entry, index) => (
                      <Link
                        key={entry.code}
                        href={entry.href}
                        onClick={() => setOpenMenu(null)}
                        className={`group flex items-start gap-5 transition-all duration-200 ease-out hover:translate-x-1 ${
                          index === 0
                            ? "pb-4"
                            : index === activeConfig.items.length - 1
                              ? "pt-4"
                              : "py-4"
                        }`}
                      >
                        <span className="w-5 shrink-0 pt-0.5 font-mono text-[11px] text-muted-foreground tabular-nums transition-colors duration-200 group-hover:text-primary">
                          {entry.code}
                        </span>
                        <div className="space-y-1">
                          <div className="font-heading text-sm font-semibold text-foreground transition-colors duration-200 group-hover:text-secondary-foreground">
                            {entry.title}
                          </div>
                          <p className="text-[11px] leading-relaxed text-muted-foreground transition-colors duration-200 group-hover:text-foreground/80">
                            {entry.description}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>

                  <div className="mt-5 border-t border-border pt-4">
                    <Link
                      href={activeConfig.footerHref}
                      onClick={() => setOpenMenu(null)}
                      className="inline-flex font-mono text-[11px] uppercase tracking-[0.18em] text-secondary-foreground transition-all duration-200 ease-out hover:translate-x-1 hover:text-foreground"
                    >
                      {activeConfig.footerLabel}
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="mx-auto grid max-w-6xl gap-8 px-6 py-7 lg:grid-cols-12">
                  <div className="lg:col-span-8">
                    <div className="grid gap-x-8 gap-y-4 md:grid-cols-2">
                      {activeConfig.items.map((entry) => {
                        const isSelected = previewItem?.code === entry.code;

                        return (
                          <Link
                            key={entry.code}
                            href={entry.href}
                            onMouseEnter={() => setHoveredItem(entry)}
                            onFocus={() => setHoveredItem(entry)}
                            onClick={() => setOpenMenu(null)}
                            className={`group flex items-start gap-4 rounded-md border p-3 transition-all duration-200 ease-out ${
                              isSelected
                                ? "border-primary/60 bg-card/90"
                                : "border-transparent hover:translate-x-1 hover:bg-card/70"
                            }`}
                          >
                            <span className="w-6 shrink-0 pt-0.5 font-mono text-xs text-muted-foreground tabular-nums transition-colors duration-200 group-hover:text-primary">
                              {entry.code}
                            </span>
                            <div className="space-y-1">
                              <div
                                className={`font-heading text-sm font-semibold transition-colors duration-200 ${
                                  isSelected
                                    ? "text-secondary-foreground"
                                    : "text-foreground group-hover:text-secondary-foreground"
                                }`}
                              >
                                {entry.title}
                              </div>
                              <p className="text-xs leading-relaxed text-muted-foreground transition-colors duration-200 group-hover:text-foreground/80">
                                {entry.description}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>

                    <div className="mt-6 border-t border-border pt-4">
                      <Link
                        href={activeConfig.footerHref}
                        onClick={() => setOpenMenu(null)}
                        className="inline-flex font-mono text-[11px] uppercase tracking-[0.16em] text-secondary-foreground transition-all duration-200 ease-out hover:translate-x-1 hover:text-foreground"
                      >
                        {activeConfig.footerLabel}
                      </Link>
                    </div>
                  </div>

                  {/* Smoothly crossfading preview card */}
                  {previewItem && (
                    <aside className="flex flex-col justify-between overflow-hidden rounded-lg border border-border-strong bg-card/95 lg:col-span-4">
                      <div>
                        <div className="relative h-44 w-full overflow-hidden border-b border-border bg-[#080B12]">
                          <AnimatePresence mode="wait">
                            <motion.div
                              key={previewItem.code}
                              initial={{ opacity: 0, scale: 1.04 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.98 }}
                              transition={{
                                duration: 0.25,
                                ease: [0.16, 1, 0.3, 1],
                              }}
                              className="h-full w-full"
                            >
                              {previewItem.imageSrc ? (
                                <img
                                  src={previewItem.imageSrc}
                                  alt={previewItem.imageAlt ?? previewItem.title}
                                  onError={(e) => {
                                    e.currentTarget.style.display = "none";
                                  }}
                                  className="h-full w-full object-cover"
                                />
                              ) : (
                                <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 px-4 text-center">
                                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#60A5FA]">
                                    {previewItem.code} // {activeConfig.label}
                                  </span>
                                  <span className="font-heading text-sm font-semibold text-[#DCE6F2]">
                                    {previewItem.title}
                                  </span>
                                </div>
                              )}
                            </motion.div>
                          </AnimatePresence>

                          <span className="absolute left-3 top-3 z-10 rounded-sm border border-border-strong bg-[#080B12]/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#DCE6F2] backdrop-blur-sm">
                            {previewItem.badge ?? activeConfig.label}
                          </span>
                        </div>

                        <AnimatePresence mode="wait">
                          <motion.div
                            key={`meta-${previewItem.code}`}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.18, ease: "easeOut" }}
                            className="p-5"
                          >
                            <h3 className="font-heading text-base font-semibold text-foreground">
                              {previewItem.title}
                            </h3>
                            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                              {previewItem.description}
                            </p>
                          </motion.div>
                        </AnimatePresence>
                      </div>

                      <div className="flex flex-col gap-2.5 border-t border-border p-5 pt-4">
                        <Button
                          asChild
                          size="sm"
                          className="w-full rounded-sm bg-primary font-mono text-[11px] uppercase tracking-[0.14em] text-primary-foreground hover:opacity-90"
                        >
                          <Link
                            href={brand.ctaHref}
                            onClick={() => setOpenMenu(null)}
                          >
                            {brand.ctaLabel}
                          </Link>
                        </Button>
                        <Link
                          href={previewItem.href}
                          onClick={() => setOpenMenu(null)}
                          className="text-center font-mono text-[10px] uppercase tracking-[0.16em] text-secondary-foreground transition hover:text-foreground"
                        >
                          View module →
                        </Link>
                      </div>
                    </aside>
                  )}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}