"use client";

import { useState } from "react";
import { ThemeProvider } from "@/hooks/useTheme";
import { ToastProvider } from "@/components/Toast";
import SpineNav from "@/components/SpineNav";
import MobileNav from "@/components/MobileNav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Work from "@/components/Work";
import Labs from "@/components/Labs";
import Now from "@/components/Now";
import Contact from "@/components/Contact";
import CommandPalette from "@/components/CommandPalette";
import BuildLogDrawer from "@/components/BuildLogDrawer";
import EasterEggModal from "@/components/EasterEggModal";

export default function Page() {
  const [buildLogOpen, setBuildLogOpen] = useState(false);
  const [easterEggOpen, setEasterEggOpen] = useState(false);

  return (
    <ThemeProvider>
      <ToastProvider>
        {/* Navigation */}
        <SpineNav />
        <MobileNav />

        {/* Command Palette */}
        <CommandPalette
          onOpenBuildLog={() => setBuildLogOpen(true)}
          onOpenEasterEgg={() => setEasterEggOpen(true)}
        />

        {/* Main content — offset for spine nav on desktop */}
        <main className="lg:ml-14">
          <Hero />
          <About />
          <Work />
          <Labs />
          <Now />
          <Contact />
        </main>

        {/* Drawers & modals */}
        <BuildLogDrawer open={buildLogOpen} onClose={() => setBuildLogOpen(false)} />
        <EasterEggModal open={easterEggOpen} onClose={() => setEasterEggOpen(false)} />
      </ToastProvider>
    </ThemeProvider>
  );
}
