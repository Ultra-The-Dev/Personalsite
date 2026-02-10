"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { profile } from "@/content/profile";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface BuildLogDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function BuildLogDrawer({ open, onClose }: BuildLogDrawerProps) {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const handle = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handle);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handle);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.2 }}
            className="fixed inset-0 z-[80] bg-black/40"
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={
              reduced
                ? { duration: 0 }
                : { type: "spring", stiffness: 300, damping: 30 }
            }
            className="fixed right-0 top-0 z-[81] h-screen w-80 overflow-y-auto border-l p-8 sm:w-96"
            style={{
              background: "var(--bg)",
              borderColor: "var(--border)",
            }}
            role="dialog"
            aria-modal="true"
            aria-label="Build log"
          >
            <div className="flex items-center justify-between">
              <h2
                className="font-serif text-lg font-semibold"
                style={{ color: "var(--fg)" }}
              >
                Build Log
              </h2>
              <button
                onClick={onClose}
                className="text-xs font-semibold uppercase tracking-widest"
                style={{ color: "var(--muted)" }}
                aria-label="Close build log"
              >
                Close
              </button>
            </div>

            <div className="hairline my-6" />

            {/* Timeline */}
            <ol className="relative ml-3 border-l" style={{ borderColor: "var(--border)" }}>
              {profile.buildLog.map((entry, i) => (
                <li key={i} className="mb-6 ml-4">
                  <span
                    className="absolute -left-1.5 mt-1.5 h-3 w-3 rounded-full border-2"
                    style={{
                      borderColor: "var(--accent)",
                      background: "var(--bg)",
                    }}
                    aria-hidden="true"
                  />
                  <p className="text-sm leading-relaxed" style={{ color: "var(--fg)" }}>
                    {entry}
                  </p>
                </li>
              ))}
            </ol>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
