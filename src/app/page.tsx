"use client";

import { useState } from "react";

import type { TrackKey } from "@/content-data/pelbrix";
import { Hero } from "@/components/sections/HeroSection";
import { Navbar } from "@/components/layout/Navbar";
import { ServicesGrid } from "@/components/sections/ServiceGrid";
import { DeliveryTimeline } from "@/components/sections/DeliveryTimeLine";
import { AuditIntakeForm } from "@/components/sections/AuditInTakeForm";
import { Footer } from "@/components/layout/Footer";

export default function HomePage() {
  const [activeTrack, setActiveTrack] = useState<TrackKey>("core");

  return (
    <div id="top" className="min-h-screen bg-[#080B12] text-[#DCE6F2]">
      {/* <Navbar
        activeTrack={activeTrack}
        onSelectTrack={(track) => setActiveTrack(track)}
      /> */}

      <main>
        <Hero activeTrack={activeTrack} />
        <ServicesGrid activeTrack={activeTrack} />
        <section id="delivery">
          <DeliveryTimeline />
        </section>
        <section id="audit">
          <AuditIntakeForm />
        </section>
      </main>

      {/* <Footer /> */}
    </div>
  );
}