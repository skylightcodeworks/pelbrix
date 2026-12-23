"use client";

import { useState } from "react";

import type { TrackKey } from "@/content-data/pelbrix";
import { Hero } from "./HeroSection";
import { Navbar } from "./Navbar";
import { ServicesGrid } from "./ServiceGrid";

export function PelbrixLanding() {
  const [activeTrack, setActiveTrack] = useState<TrackKey>("core");

  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <Navbar
        activeTrack={activeTrack}
        onSelectTrack={(track) => setActiveTrack(track)}
      />
      <main>
        <Hero activeTrack={activeTrack} />
        <ServicesGrid />
      </main>
    </div>
  );
}