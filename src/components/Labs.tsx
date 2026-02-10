"use client";

import { motion } from "framer-motion";
import { profile } from "@/content/profile";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export default function Labs() {
  const reduced = useReducedMotion();
  const fadeUp = reduced
    ? {}
    : { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-80px" } };

  return (
    <section id="labs" className="px-6 py-24 lg:pl-24 lg:pr-12">
      <motion.p
        {...fadeUp}
        transition={{ duration: 0.5 }}
        className="small-caps mb-2 text-xs font-semibold tracking-widest"
        style={{ color: "var(--muted)" }}
      >
        Labs
      </motion.p>
      <div className="hairline mb-10" />

      <motion.h2
        {...fadeUp}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="font-serif text-display-sm font-semibold"
        style={{ color: "var(--fg)" }}
      >
        Experiments &amp; explorations
      </motion.h2>

      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {profile.labs.map((lab, i) => (
          <motion.div
            key={i}
            {...fadeUp}
            transition={{ duration: 0.4, delay: 0.1 + i * 0.05 }}
            className="rounded-lg border p-4"
            style={{
              borderColor: "var(--border)",
              background: "var(--surface)",
            }}
          >
            <span
              className="mb-2 block text-[10px] font-semibold uppercase tracking-widest"
              style={{ color: "var(--accent)" }}
              aria-hidden="true"
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <p className="text-sm leading-relaxed" style={{ color: "var(--fg)" }}>
              {lab}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
