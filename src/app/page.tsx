"use client";

import Hero from "./components/Hero";
import AboutSection from "./components/AboutSection";
import MilestoneTimeline from "./components/MilestoneTimeline";
import HotelsSection from "./components/HotelsSection";
import ClubsSection from "./components/ClubsSection";
import DiningSection from "./components/DiningSection";

export default function Home() {
  return (
    <main className="bg-white min-h-screen text-charcoal-900 selection:bg-charcoal-900 selection:text-white">
      <Hero />
      <AboutSection />
      <MilestoneTimeline />
      <HotelsSection />
      <ClubsSection />
      <DiningSection />
    </main>
  );
}
