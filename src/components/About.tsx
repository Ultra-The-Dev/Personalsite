"use client";

import { motion } from "framer-motion";
import { profile } from "@/content/profile";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export default function About() {
  const reduced = useReducedMotion();
  const fadeUp = reduced
    ? {}
    : { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-80px" } };

  return (
    <section id="about" className="px-6 py-24 lg:pl-24 lg:pr-12">
      {/* Section label */}
      <motion.p
        {...fadeUp}
        transition={{ duration: 0.5 }}
        className="small-caps mb-2 text-xs font-semibold tracking-widest"
        style={{ color: "var(--muted)" }}
      >
        About
      </motion.p>
      <div className="hairline mb-10" />

      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Left: 3 truths */}
        <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.1 }}>
          <h2
            className="font-serif text-display-sm font-semibold"
            style={{ color: "var(--fg)" }}
          >
            Three truths
          </h2>
          <ul className="mt-6 space-y-4">
            {profile.about.truths.map((truth, i) => (
              <li
                key={i}
                className="flex items-start gap-3 text-sm leading-relaxed"
                style={{ color: "var(--fg)" }}
              >
                <span
                  className="mt-1 block h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ background: "var(--accent)" }}
                  aria-hidden="true"
                />
                {truth}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Right: paragraph + signature */}
        <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.2 }}>
          <p
            className="text-sm leading-relaxed"
            style={{ color: "var(--fg)" }}
          >
            {profile.about.paragraph}
          </p>
          <p
            className="mt-6 font-serif text-base italic"
            style={{ color: "var(--accent)" }}
          >
            &ldquo;{profile.about.signatureLine}&rdquo;
          </p>
        </motion.div>
      </div>

      {/* Values chips */}
      <motion.div
        {...fadeUp}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mt-12 flex flex-wrap gap-2"
        role="list"
        aria-label="Values"
      >
        {profile.about.valuesChips.map((chip) => (
          <span
            key={chip}
            role="listitem"
            className="rounded-full border px-4 py-1.5 text-[11px] font-medium uppercase tracking-wider"
            style={{
              borderColor: "var(--border)",
              color: "var(--muted)",
            }}
          >
            {chip}
          </span>
        ))}
      </motion.div>
    </section>
  );
}
