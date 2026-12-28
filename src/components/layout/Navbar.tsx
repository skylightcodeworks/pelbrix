"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu } from "lucide-react";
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

const SERVICE_COLUMN_HEADINGS = [
  "Engineering & Product",
  "AI, Data & Design",
  "Infra, QA & Growth",
] as const;

export function Navbar({ activeTrack, onSelectTrack }: NavbarProps) {
  const router = useRouter();
  const { brand, nav } = pelbrixContent;
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);
  const [hoveredItem, setHoveredItem] = useState<MegaMenuEntry | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [popoverLeft, setPopoverLeft] = useState<number>(0);

  const headerRef = useRef<HTMLElement>(null);
  const navInnerRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef<Partial<Record<MenuKey, HTMLButtonElement | null>>>(
    {}
  );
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
    }, 150);
  };

  const updatePopoverPosition = useCallback(() => {
    if (!openMenu) return;
    const trigger = triggerRefs.current[openMenu];
    const container = navInnerRef.current;
    if (!trigger || !container) return;

    const triggerRect = trigger.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();
    const cardWidth = openMenu === "company" ? 360 : 420;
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
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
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

  const groupedServices = useMemo(() => {
    const items = pelbrixMegaMenus.services.items;
    const perColumn = Math.ceil(items.length / 3);

    return SERVICE_COLUMN_HEADINGS.map((heading, idx) => ({
      heading,
      items: items.slice(idx * perColumn, (idx + 1) * perColumn),
    }));
  }, []);

  const handleMenuClick = (menuKey: MenuKey) => {
    if (menuKey === "services") {
      setOpenMenu(null);
      router.push("/marketings/services");
      return;
    }
    if (menuKey === "industries") {
      setOpenMenu(null);
      router.push("/marketings/industries");
      return;
    }
    setOpenMenu((prev) => (prev === menuKey ? null : menuKey));
  };

  return (
    <header
      ref={headerRef}
      onMouseEnter={clearCloseTimer}
      onMouseLeave={scheduleClose}
      className="sticky top-0 z-50 border-b border-white/10 bg-[#080B12]/95 backdrop-blur-md"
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
          <span className="font-heading text-xl font-bold tracking-tight text-white transition-colors duration-200 group-hover:text-[#22D3EE]">
            {brand.name}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400 transition-colors duration-200 group-hover:text-slate-200">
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
                  className="flex items-center rounded-full border border-white/15 bg-[#0B101B] px-3 py-1 transition-colors duration-200 hover:border-[#22D3EE]/50"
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
                            ? "text-white"
                            : "text-slate-400 hover:-translate-y-[0.5px] hover:text-white"
                        }`}
                      >
                        {track.navLabel}
                        <span
                          className={`absolute inset-x-0 -bottom-1 h-[2px] origin-left bg-[#22D3EE] transition-transform duration-200 ease-out ${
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
                <div
                  key={item.label}
                  className="relative inline-flex h-16 items-center"
                >
                  <button
                    ref={(el) => {
                      triggerRefs.current[menuKey] = el;
                    }}
                    type="button"
                    aria-expanded={isOpen}
                    onMouseEnter={() => openWithHover(menuKey)}
                    onClick={() => handleMenuClick(menuKey)}
                    className={`group relative inline-flex h-16 items-center gap-1 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors duration-200 ease-out ${
                      isOpen ? "text-white" : "text-slate-400 hover:text-white"
                    }`}
                  >
                    <span className="transition-transform duration-200 ease-out group-hover:-translate-y-[1px]">
                      {item.label}
                    </span>
                    <span
                      role="button"
                      tabIndex={-1}
                      aria-label={`Toggle ${item.label} menu`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setOpenMenu((prev) =>
                          prev === menuKey ? null : menuKey
                        );
                      }}
                      className="inline-flex h-5 w-5 items-center justify-center rounded-sm hover:bg-white/10"
                    >
                      <ChevronDown
                        className={`h-3 w-3 transition-transform duration-200 ease-out ${
                          isOpen
                            ? "rotate-180 text-[#22D3EE]"
                            : "opacity-70 group-hover:translate-y-[1px] group-hover:opacity-100"
                        }`}
                      />
                    </span>
                    <span
                      className={`absolute inset-x-0 bottom-0 h-0.5 origin-left bg-[#22D3EE] transition-transform duration-200 ease-out ${
                        isOpen
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-50"
                      }`}
                    />
                  </button>
                </div>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                onMouseEnter={() => setOpenMenu(null)}
                onClick={() => setOpenMenu(null)}
                className="group relative inline-flex h-16 items-center font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400 transition-colors duration-200 ease-out hover:text-white"
              >
                <span className="transition-transform duration-200 ease-out group-hover:-translate-y-[1px]">
                  {item.label}
                </span>
                <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-[#22D3EE]/70 transition-transform duration-200 ease-out group-hover:scale-x-100" />
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <Button
            asChild
            variant="outline"
            size="sm"
            className="rounded-sm border-white/15 bg-[#0B101B] font-mono text-[11px] uppercase tracking-[0.14em] text-white transition-all duration-200 ease-out hover:-translate-y-[1px] hover:border-[#22D3EE] hover:bg-[#22D3EE] hover:text-[#080B12]"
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
              className="border-white/15 bg-transparent text-white hover:border-[#22D3EE]/60"
              aria-label="Open menu"
            >
              <Menu className="h-4 w-4" />
            </Button>
          </SheetTrigger>
          <SheetContent className="border-white/10 bg-[#0B101B] text-[#DCE6F2]">
            <SheetHeader>
              <SheetTitle className="text-left font-heading text-white">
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
                      className="rounded-md border border-white/10 bg-[#080B12] px-3 py-2.5 text-left font-mono text-xs uppercase tracking-[0.14em] text-white transition hover:border-[#22D3EE]/60"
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
                    className="rounded-md border border-white/10 bg-[#080B12] px-3 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-white transition hover:border-[#22D3EE]/60"
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Button
                asChild
                className="mt-3 rounded-sm bg-[#22D3EE] font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#080B12] hover:bg-[#38BDF8]"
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

        {/* Mega Menu Dropdown */}
        <AnimatePresence mode="wait">
          {activeConfig && (
            <motion.div
              key={activeConfig.id}
              initial={{ opacity: 0, y: -8, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.99 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              style={
                activeConfig.layout === "compact"
                  ? {
                      left: `${popoverLeft}px`,
                      width: `${openMenu === "company" ? 360 : 420}px`,
                    }
                  : undefined
              }
              className={
                activeConfig.layout === "compact"
                  ? "absolute top-full z-50 mt-2 max-h-[calc(100vh-5.5rem)] origin-top overflow-y-auto rounded-2xl border border-white/12 bg-[#0B101B] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
                  : "fixed inset-x-0 top-16 z-50 px-4 pt-2 sm:px-6"
              }
            >
              {activeConfig.layout === "compact" ? (
                <div>
                  <div className="divide-y divide-white/8">
                    {activeConfig.items.map((entry, index) => (
                      <Link
                        key={entry.code}
                        href={entry.href}
                        onClick={() => setOpenMenu(null)}
                        className={`group flex items-start gap-4 transition-all duration-150 hover:translate-x-1 ${
                          index === 0
                            ? "pb-3"
                            : index === activeConfig.items.length - 1
                              ? "pt-3"
                              : "py-3"
                        }`}
                      >
                        <span className="w-5 shrink-0 pt-0.5 font-mono text-[11px] text-slate-500 tabular-nums transition-colors group-hover:text-[#22D3EE]">
                          {entry.code}
                        </span>
                        <div className="space-y-0.5">
                          <div className="font-heading text-sm font-semibold text-white transition-colors group-hover:text-[#22D3EE]">
                            {entry.title}
                          </div>
                          <p className="text-[11px] leading-snug text-slate-400">
                            {entry.description}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>

                  <div className="mt-4 border-t border-white/10 pt-3.5">
                    <Link
                      href={
                        openMenu === "industries"
                          ? "/marketings/industries"
                          : activeConfig.footerHref
                      }
                      onClick={() => setOpenMenu(null)}
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#22D3EE] transition-colors hover:text-white"
                    >
                      {activeConfig.footerLabel}
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="mx-auto max-h-[calc(100vh-5.5rem)] max-w-7xl overflow-y-auto rounded-2xl border border-white/12 bg-[#0B101B] p-6 shadow-[0_24px_64px_rgba(0,0,0,0.75)] lg:p-7">
                  <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
                    <div className="grid gap-6 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-3 lg:gap-7">
                      {groupedServices.map((group) => (
                        <div key={group.heading} className="space-y-3">
                          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                            {group.heading}
                          </p>
                          <div className="space-y-1">
                            {group.items.map((entry) => {
                              const isSelected = previewItem?.code === entry.code;

                              return (
                                <Link
                                  key={entry.code}
                                  href={entry.href}
                                  onMouseEnter={() => setHoveredItem(entry)}
                                  onFocus={() => setHoveredItem(entry)}
                                  onClick={() => setOpenMenu(null)}
                                  className={`group block rounded-lg px-2.5 py-2 transition-colors duration-150 ${
                                    isSelected
                                      ? "bg-white/[0.06]"
                                      : "hover:bg-white/[0.04]"
                                  }`}
                                >
                                  <div
                                    className={`font-heading text-sm font-semibold transition-colors ${
                                      isSelected
                                        ? "text-[#22D3EE]"
                                        : "text-white group-hover:text-[#22D3EE]"
                                    }`}
                                  >
                                    {entry.title}
                                  </div>
                                  <p className="mt-0.5 text-xs leading-snug text-slate-400">
                                    {entry.description}
                                  </p>
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>

                    <aside className="flex flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#101726] lg:col-span-3">
                      <div>
                        <div className="relative h-36 w-full overflow-hidden bg-[#080B12]">
                          {previewItem?.imageSrc ? (
                            <img
                              src={previewItem.imageSrc}
                              alt={previewItem.imageAlt ?? previewItem.title}
                              onError={(e) => {
                                e.currentTarget.style.display = "none";
                              }}
                              className="h-full w-full object-cover opacity-85 transition-transform duration-300"
                            />
                          ) : null}
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101726] via-transparent to-transparent" />
                          <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-[#080B12]/85 px-3 py-1 font-mono text-[10px] font-medium text-[#DCE6F2] backdrop-blur-sm">
                            Free consultation
                          </span>
                        </div>

                        <div className="px-5 pt-3">
                          <h3 className="font-heading text-base font-semibold text-white">
                            Not sure which service fits?
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                            Tell us what you are building and we will point you
                            to the right team.
                          </p>
                        </div>
                      </div>

                      <div className="p-5 pt-4">
                        <Link
                          href={brand.ctaHref}
                          onClick={() => setOpenMenu(null)}
                          className="group flex h-11 w-full items-center justify-between rounded-full bg-[#22D3EE] pl-5 pr-1.5 text-xs font-semibold text-[#080B12] transition hover:bg-[#38BDF8]"
                        >
                          <span>{brand.ctaLabel}</span>
                          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#080B12] text-[#22D3EE] transition-transform group-hover:rotate-12">
                            <ArrowUpRight className="h-4 w-4" />
                          </span>
                        </Link>

                        <Link
                          href="/marketings/services"
                          onClick={() => setOpenMenu(null)}
                          className="mt-3 flex items-center justify-center gap-1 font-mono text-[11px] text-slate-300 transition hover:text-[#22D3EE]"
                        >
                          <span>View all services</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </aside>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}