"use client";

import { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { WorkProject } from "@/content/profile";
import { profile } from "@/content/profile";

interface ProjectModalProps {
  project: WorkProject | null;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export default function ProjectModal({ project, onClose, onNext, onPrev }: ProjectModalProps) {
  const reduced = useReducedMotion();

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    },
    [onClose, onNext, onPrev]
  );

  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, handleKeyDown]);

  // Find current index for the exhibit number
  const currentIndex = project
    ? profile.workProjects.findIndex((p) => p.title === project.title)
    : -1;

  return (
    <AnimatePresence>
      {project && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.2 }}
            className="fixed inset-0 z-[70] bg-black/60"
            onClick={onClose}
          />

          {/* Modal — museum placard style */}
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 30, scale: 0.97 }}
            transition={
              reduced
                ? { duration: 0 }
                : { type: "spring", stiffness: 300, damping: 28 }
            }
            className="fixed inset-x-4 top-[10%] z-[71] mx-auto max-w-lg rounded-lg border p-8 shadow-2xl sm:inset-x-auto sm:w-full"
            style={{
              background: "var(--bg)",
              borderColor: "var(--border)",
            }}
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} case study`}
          >
            {/* Exhibit number */}
            <span
              className="small-caps text-[10px] font-semibold tracking-widest"
              style={{ color: "var(--muted)" }}
            >
              Exhibit {String(currentIndex + 1).padStart(2, "0")} / {String(profile.workProjects.length).padStart(2, "0")}
            </span>

            {/* Hairline */}
            <div className="hairline my-4" />

            {/* Title */}
            <h2
              className="font-serif text-2xl font-bold sm:text-3xl"
              style={{ color: "var(--fg)" }}
            >
              {project.title}
            </h2>

            {/* Tag */}
            <p
              className="mt-1 text-xs font-medium uppercase tracking-wider"
              style={{ color: "var(--accent)" }}
            >
              {project.tag}
            </p>

            {/* Story */}
            <p className="mt-6 text-sm leading-relaxed" style={{ color: "var(--fg)" }}>
              {project.story}
            </p>

            {/* Details grid */}
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div>
                <span
                  className="small-caps block text-[10px] font-semibold tracking-widest"
                  style={{ color: "var(--muted)" }}
                >
                  Role
                </span>
                <span className="mt-1 block text-sm" style={{ color: "var(--fg)" }}>
                  {project.role}
                </span>
              </div>
              <div>
                <span
                  className="small-caps block text-[10px] font-semibold tracking-widest"
                  style={{ color: "var(--muted)" }}
                >
                  Outcome
                </span>
                <span className="mt-1 block text-sm" style={{ color: "var(--fg)" }}>
                  {project.outcome}
                </span>
              </div>
            </div>

            {/* Tools */}
            <div className="mt-5">
              <span
                className="small-caps block text-[10px] font-semibold tracking-widest"
                style={{ color: "var(--muted)" }}
              >
                Tools
              </span>
              <div className="mt-2 flex flex-wrap gap-2">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded border px-2.5 py-1 text-[10px] font-medium"
                    style={{
                      borderColor: "var(--border)",
                      color: "var(--muted)",
                    }}
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Hairline */}
            <div className="hairline my-6" />

            {/* Nav */}
            <div className="flex items-center justify-between">
              <button
                onClick={onPrev}
                className="text-xs font-medium tracking-wide"
                style={{ color: "var(--muted)" }}
                aria-label="Previous exhibit"
              >
                ← Prev exhibit
              </button>
              <button
                onClick={onClose}
                className="text-xs font-medium tracking-wide"
                style={{ color: "var(--muted)" }}
                aria-label="Close modal"
              >
                Close
              </button>
              <button
                onClick={onNext}
                className="text-xs font-medium tracking-wide"
                style={{ color: "var(--accent)" }}
                aria-label="Next exhibit"
              >
                Next exhibit →
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
