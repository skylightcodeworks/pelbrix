"use client";

import { useState, type ReactNode } from "react";
import type { TrackKey } from "@/content-data/pelbrix";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export function AppShell({ children }: { children: ReactNode }) {
  const [activeTrack, setActiveTrack] = useState<TrackKey>("core");

  return (
    <>
      <Navbar
        activeTrack={activeTrack}
        onSelectTrack={(track) => setActiveTrack(track)}
      />
      <main className="min-h-screen">{children}</main>
      <Footer />
    </>
  );
}