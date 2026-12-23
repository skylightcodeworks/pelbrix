"use client";

import { useState } from "react";

import type { TrackKey } from "@/content-data/pelbrix";
import { Hero } from "../sections/HeroSection";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ServicesGrid } from "../ui/ServiceGrid";
import { DeliveryTimeline } from "../sections/DeliveryTimeLine";
import { AuditIntakeForm } from "../sections/AuditInTakeForm";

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
        <DeliveryTimeline />
        <AuditIntakeForm />
      </main>
      <Footer />
    </div>
  );
}