"use client";

import { useState } from "react";

import type { TrackKey } from "@/content-data/pelbrix";
import { Hero } from "@/components/ui/website/HeroSection";
import { Navbar } from "@/components/ui/website/Navbar";
import { ServicesGrid } from "@/components/ui/website/ServiceGrid";
import { DeliveryTimeline } from "@/components/ui/website/DeliveryTimeLine";
import { AuditIntakeForm } from "@/components/ui/website/AuditInTakeForm";

export default function HomePage() {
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
        <DeliveryTimeline />
        <AuditIntakeForm />
      </main>
    </div>
  );
}