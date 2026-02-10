"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { profile } from "@/content/profile";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useTheme } from "@/hooks/useTheme";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const { theme, toggleTheme } = useTheme();
  const reduced = useReducedMotion();

  const scrollTo = (id: string) => {
    setOpen(false);
    // Small delay so drawer closes first
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 150);
  };

  return (
    <>
      {/* Top bar */}
      <header
        className="fixed left-0 right-0 top-0 z-50 flex h-12 items-center justify-between px-4 lg:hidden"
        style={{
          background: "var(--bg)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <span
          className="font-serif text-sm font-bold"
          style={{ color: "var(--fg)" }}
        >
          JB
        </span>
        <button
          onClick={() => setOpen(true)}
          className="text-xs font-semibold uppercase tracking-widest"
          style={{ color: "var(--muted)" }}
          aria-label="Open navigation menu"
        >
          Menu
        </button>
      </header>

      {/* Drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={reduced ? { duration: 0 } : { duration: 0.2 }}
              className="fixed inset-0 z-[60] bg-black/40"
              onClick={() => setOpen(false)}
            />
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={
                reduced
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 300, damping: 30 }
              }
              className="fixed right-0 top-0 z-[61] flex h-screen w-64 flex-col justify-between p-8"
              style={{ background: "var(--surface)" }}
              aria-label="Mobile navigation"
            >
              <div>
                <button
                  onClick={() => setOpen(false)}
                  className="mb-8 text-xs font-semibold uppercase tracking-widest"
                  style={{ color: "var(--muted)" }}
                  aria-label="Close navigation menu"
                >
                  Close
                </button>
                <ul className="flex flex-col gap-5">
                  {profile.sections.map((section) => (
                    <li key={section.id}>
                      <button
                        onClick={() => scrollTo(section.id)}
                        className="text-base font-medium"
                        style={{
                          color:
                            active === section.id
                              ? "var(--accent)"
                              : "var(--fg)",
                        }}
                      >
                        {section.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                onClick={toggleTheme}
                className="text-xs font-semibold uppercase tracking-widest"
                style={{ color: "var(--muted)" }}
              >
                {theme === "paper" ? "Night Gallery →" : "Paper →"}
              </button>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
