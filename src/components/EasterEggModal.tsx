"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { profile } from "@/content/profile";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface EasterEggModalProps {
  open: boolean;
  onClose: () => void;
}

export default function EasterEggModal({ open, onClose }: EasterEggModalProps) {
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
            className="fixed inset-0 z-[90] bg-black/60"
            onClick={onClose}
          />
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
            transition={reduced ? { duration: 0 } : { duration: 0.3 }}
            className="fixed inset-x-4 top-[25%] z-[91] mx-auto max-w-sm rounded-lg border p-8 text-center shadow-2xl sm:inset-x-auto sm:w-full"
            style={{
              background: "var(--surface)",
              borderColor: "var(--accent)",
            }}
            role="dialog"
            aria-modal="true"
            aria-label="Easter egg"
          >
            <span className="mb-4 block text-3xl" aria-hidden="true">
              ✦
            </span>
            <h2
              className="font-serif text-xl font-bold"
              style={{ color: "var(--fg)" }}
            >
              {profile.easterEgg.title}
            </h2>
            <p
              className="mt-4 text-sm leading-relaxed"
              style={{ color: "var(--muted)" }}
            >
              {profile.easterEgg.message}
            </p>
            <button
              onClick={onClose}
              className="mt-6 rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-widest"
              style={{
                background: "var(--accent)",
                color: "var(--bg)",
              }}
            >
              Nice.
            </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
