"use client";

import { motion } from "framer-motion";
import { profile } from "@/content/profile";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useToast } from "./Toast";

export default function Contact() {
  const reduced = useReducedMotion();
  const { toast } = useToast();

  const fadeUp = reduced
    ? {}
    : { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-80px" } };

  const copyEmail = () => {
    navigator.clipboard.writeText(profile.links.email).then(() => {
      toast("Email copied to clipboard");
    });
  };

  return (
    <section id="contact" className="px-6 py-24 lg:pl-24 lg:pr-12">
      <motion.p
        {...fadeUp}
        transition={{ duration: 0.5 }}
        className="small-caps mb-2 text-xs font-semibold tracking-widest"
        style={{ color: "var(--muted)" }}
      >
        Contact
      </motion.p>
      <div className="hairline mb-10" />

      <motion.h2
        {...fadeUp}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="font-serif text-display-sm font-semibold"
        style={{ color: "var(--fg)" }}
      >
        Let&apos;s talk.
      </motion.h2>

      <motion.p
        {...fadeUp}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="mt-3 text-sm"
        style={{ color: "var(--muted)" }}
      >
        Open to conversations about product, travel systems, and shipping things that matter.
      </motion.p>

      <motion.div
        {...fadeUp}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mt-8 flex flex-wrap items-center gap-4"
      >
        {/* Copy email */}
        <button
          onClick={copyEmail}
          className="rounded-full px-6 py-2.5 text-sm font-semibold transition-colors"
          style={{ background: "var(--fg)", color: "var(--bg)" }}
        >
          Copy email
        </button>

        {/* Email link */}
        <a
          href={`mailto:${profile.links.email}`}
          className="text-sm font-medium transition-colors"
          style={{ color: "var(--accent)" }}
        >
          {profile.links.email} ↗
        </a>
      </motion.div>

      {/* Links */}
      <motion.div
        {...fadeUp}
        transition={{ duration: 0.5, delay: 0.25 }}
        className="mt-6 flex flex-wrap gap-4"
      >
        {profile.links.linkedin && (
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium transition-colors"
            style={{ color: "var(--muted)" }}
          >
            LinkedIn ↗
          </a>
        )}
        {profile.links.socialOptional && (
          <a
            href={profile.links.socialOptional}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium transition-colors"
            style={{ color: "var(--muted)" }}
          >
            Social ↗
          </a>
        )}
      </motion.div>

      {/* Footer */}
      <div className="hairline mt-16 mb-4" />
      <p className="text-[10px] tracking-wide" style={{ color: "var(--muted)" }}>
        © {new Date().getFullYear()} {profile.name}. Built with quiet intensity.
      </p>
    </section>
  );
}
