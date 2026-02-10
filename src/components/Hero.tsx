"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { profile } from "@/content/profile";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export default function Hero() {
  const reduced = useReducedMotion();
  const [tickerIndex, setTickerIndex] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const interval = setInterval(() => {
      setTickerIndex((i) => (i + 1) % profile.statusTicker.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [reduced]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-center px-6 pt-16 lg:pl-24 lg:pr-12"
    >
      {/* Headline */}
      <motion.h1
        initial={reduced ? {} : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="font-serif text-display-lg font-bold leading-tight"
        style={{ color: "var(--fg)" }}
      >
        {profile.heroHeadline}
      </motion.h1>

      {/* Subline */}
      <motion.p
        initial={reduced ? {} : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mt-3 text-sm tracking-wide"
        style={{ color: "var(--muted)" }}
      >
        {profile.heroSubline}
      </motion.p>

      {/* Status ticker */}
      <div className="mt-6 h-6 overflow-hidden" aria-live="polite" aria-atomic="true">
        <AnimatePresence mode="wait">
          <motion.p
            key={tickerIndex}
            initial={reduced ? {} : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? {} : { opacity: 0, y: -8 }}
            transition={{ duration: reduced ? 0 : 0.4 }}
            className="text-xs font-medium uppercase tracking-widest"
            style={{ color: "var(--accent)" }}
          >
            {profile.statusTicker[tickerIndex]}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Passport strip */}
      <motion.div
        initial={reduced ? {} : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="mt-8 flex flex-wrap gap-2"
        role="list"
        aria-label="Skills"
      >
        {profile.passportChips.map((chip, i) => (
          <motion.span
            key={chip}
            role="listitem"
            whileHover={reduced ? {} : { y: -2, rotate: Math.random() > 0.5 ? 0.5 : -0.5 }}
            className="inline-block cursor-default rounded border px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest transition-colors"
            style={{
              borderColor: "var(--border)",
              color: "var(--muted)",
              background: "var(--surface)",
            }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
          >
            {chip}
          </motion.span>
        ))}
      </motion.div>

      {/* CTAs */}
      <motion.div
        initial={reduced ? {} : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.7 }}
        className="mt-10 flex items-center gap-4"
      >
        <button
          onClick={() => scrollTo("work")}
          className="rounded-full px-6 py-2.5 text-sm font-semibold transition-colors"
          style={{ background: "var(--fg)", color: "var(--bg)" }}
        >
          See Work
        </button>
        <button
          onClick={() => scrollTo("contact")}
          className="rounded-full border px-6 py-2.5 text-sm font-semibold transition-colors"
          style={{ borderColor: "var(--border)", color: "var(--fg)" }}
        >
          Contact
        </button>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={reduced ? {} : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 lg:left-24 lg:translate-x-0"
      >
        <motion.span
          animate={reduced ? {} : { y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="block text-xs tracking-widest"
          style={{ color: "var(--muted)" }}
          aria-hidden="true"
        >
          ↓
        </motion.span>
      </motion.div>
    </section>
  );
}
