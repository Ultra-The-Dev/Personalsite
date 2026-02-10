"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { WorkProject } from "@/content/profile";

interface ProjectCardProps {
  project: WorkProject;
  highlighted?: boolean;
  onClick: () => void;
}

export default function ProjectCard({ project, highlighted, onClick }: ProjectCardProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLButtonElement>(null);

  // Magnetic hover values
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotate = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });
  const springRotate = useSpring(rotate, { stiffness: 300, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = (e.clientX - centerX) / rect.width;
    const deltaY = (e.clientY - centerY) / rect.height;
    x.set(deltaX * 5);
    y.set(deltaY * 4);
    rotate.set(deltaX * 0.4);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    rotate.set(0);
  };

  return (
    <motion.button
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        borderColor: "var(--border)",
        background: "var(--surface)",
        ...(reduced ? {} : { x: springX, y: springY, rotateZ: springRotate }),
      }}
      initial={reduced ? {} : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      className={`group relative w-full cursor-pointer rounded-lg border p-6 text-left transition-colors ${
        highlighted ? "lg:col-span-2 lg:row-span-2 lg:p-10" : ""
      }`}
      aria-label={`View ${project.title} case study`}
    >
      {/* Glow effect for night theme */}
      <div
        className="absolute inset-0 rounded-lg opacity-0 transition-opacity group-hover:opacity-100"
        style={{ background: "var(--glow)" }}
        aria-hidden="true"
      />

      <div className="relative">
        {/* Tag */}
        <span
          className="small-caps text-[10px] font-semibold tracking-widest"
          style={{ color: "var(--muted)" }}
        >
          {project.tag}
        </span>

        {/* Title */}
        <h3
          className={`mt-2 font-serif font-semibold ${
            highlighted ? "text-display-sm" : "text-xl"
          }`}
          style={{ color: "var(--fg)" }}
        >
          {project.title}
        </h3>

        {/* Outcome */}
        <p className="mt-2 text-sm" style={{ color: "var(--muted)" }}>
          {project.outcome}
        </p>

        {/* Arrow */}
        <span
          className="mt-4 inline-block text-xs font-medium tracking-wide transition-transform group-hover:translate-x-1"
          style={{ color: "var(--accent)" }}
          aria-hidden="true"
        >
          ↗
        </span>
      </div>
    </motion.button>
  );
}
