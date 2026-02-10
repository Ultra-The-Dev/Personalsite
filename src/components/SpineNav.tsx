"use client";

import { profile } from "@/content/profile";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useTheme } from "@/hooks/useTheme";
import { motion } from "framer-motion";

export default function SpineNav() {
  const active = useActiveSection();
  const { theme, toggleTheme } = useTheme();

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      aria-label="Main navigation"
      className="fixed left-0 top-0 z-50 hidden h-screen w-14 flex-col items-center justify-between border-r py-6 lg:flex"
      style={{ borderColor: "var(--border)", background: "var(--bg)" }}
    >
      {/* Top: initials */}
      <button
        onClick={() => scrollTo("hero")}
        className="font-serif text-sm font-bold"
        style={{ color: "var(--fg)" }}
        aria-label="Scroll to top"
      >
        JB
      </button>

      {/* Middle: section links */}
      <ul className="flex flex-col items-center gap-4">
        {profile.sections.map((section) => (
          <li key={section.id}>
            <button
              onClick={() => scrollTo(section.id)}
              className="group relative flex h-8 w-8 items-center justify-center"
              aria-label={`Go to ${section.label}`}
              aria-current={active === section.id ? "true" : undefined}
            >
              {active === section.id && (
                <motion.span
                  layoutId="nav-indicator"
                  className="absolute inset-0 rounded-full"
                  style={{ background: "var(--accent)", opacity: 0.15 }}
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <span
                className="relative text-[10px] font-semibold uppercase tracking-widest"
                style={{
                  color:
                    active === section.id ? "var(--accent)" : "var(--muted)",
                }}
              >
                {section.label.charAt(0)}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {/* Bottom: theme toggle */}
      <button
        onClick={toggleTheme}
        className="text-xs"
        style={{ color: "var(--muted)" }}
        aria-label={`Switch to ${theme === "paper" ? "Night Gallery" : "Paper"} theme`}
      >
        {theme === "paper" ? "☽" : "☼"}
      </button>
    </nav>
  );
}
