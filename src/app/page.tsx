"use client";

import { useState } from "react";

import type { TrackKey } from "@/content-data/pelbrix";
import { Hero } from "@/components/sections/HeroSection";
import { Navbar } from "@/components/layout/Navbar";
import { ServicesGrid } from "@/components/sections/ServiceGrid";
import { Footer } from "@/components/layout/Footer";
import { AgenticFlowPipeline } from "@/components/sections/AgenticFlowPipiline";
import { ServiceStackAccordion } from "@/components/sections/ServiceStackAccordotion";
import { SomeOfOurWorkSection } from "@/components/sections/OurSomeWorkSection";
import { WhatWeWorkInSection } from "@/components/sections/WhatWeWorkIn";
import { TheRecordSection } from "@/components/sections/TheRecordSection";
import { NotesSection } from "@/components/sections/NotesSection";
import { ConsultOrbitalSection } from "@/components/animation/consultOrbitalSections";
import { ScrollOrbitalMorphSection } from "@/components/animation/scrollOrbitalBeatSection";

export default function HomePage() {
  const [activeTrack, setActiveTrack] = useState<TrackKey>("core");

  return (
    <div id="top" className="min-h-screen bg-[#080B12] text-[#DCE6F2]">
      {/* <Navbar
        activeTrack={activeTrack}
        onSelectTrack={(track) => setActiveTrack(track)}
      /> */}

<main className="relative">
  <Hero activeTrack={activeTrack} />
  <ScrollOrbitalMorphSection />
  {/* <ServicesGrid activeTrack={activeTrack} /> */}
  <AgenticFlowPipeline />
  <ServiceStackAccordion />
  <div className="relative z-[70] -mt-28">
    <SomeOfOurWorkSection />
  </div>
  <div className="relative z-10 bg-[#080B12]">
    <WhatWeWorkInSection />
    <TheRecordSection />
    <NotesSection />
    <ConsultOrbitalSection />
  </div>
</main>

      {/* <Footer /> */}
    </div>
  );
}