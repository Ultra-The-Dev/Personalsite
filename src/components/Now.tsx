"use client";

import { motion } from "framer-motion";
import { profile } from "@/content/profile";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const tiles = [
  { label: "Focus", value: profile.now.focus },
  { label: "Building", value: profile.now.building },
  { label: "Learning", value: profile.now.learning },
  { label: "Reading", value: profile.now.reading },
  { label: "Open to", value: profile.now.openTo },
];

export default function Now() {
  const reduced = useReducedMotion();
  const fadeUp = reduced
    ? {}
    : { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-80px" } };

  return (
    <section id="now" className="px-6 py-24 lg:pl-24 lg:pr-12">
      <motion.p
        {...fadeUp}
        transition={{ duration: 0.5 }}
        className="small-caps mb-2 text-xs font-semibold tracking-widest"
        style={{ color: "var(--muted)" }}
      >
        Now
      </motion.p>
      <div className="hairline mb-2" />
      <motion.p
        {...fadeUp}
        transition={{ duration: 0.5, delay: 0.05 }}
        className="mb-10 text-[10px] tracking-wide"
        style={{ color: "var(--muted)" }}
      >
        Last updated: {profile.now.lastUpdated}
      </motion.p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tiles.map((tile, i) => (
          <motion.div
            key={tile.label}
            {...fadeUp}
            transition={{ duration: 0.4, delay: 0.1 + i * 0.05 }}
            className="rounded-lg border p-5"
            style={{
              borderColor: "var(--border)",
              background: "var(--surface)",
            }}
          >
            <span
              className="small-caps mb-2 block text-[10px] font-semibold tracking-widest"
              style={{ color: "var(--accent)" }}
            >
              {tile.label}
            </span>
            <p className="text-sm leading-relaxed" style={{ color: "var(--fg)" }}>
              {tile.value}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
