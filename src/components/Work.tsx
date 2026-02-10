"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { profile, type WorkProject } from "@/content/profile";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";

export default function Work() {
  const reduced = useReducedMotion();
  const [activeProject, setActiveProject] = useState<WorkProject | null>(null);

  const activeIndex = activeProject
    ? profile.workProjects.findIndex((p) => p.title === activeProject.title)
    : -1;

  const onNext = useCallback(() => {
    const next = (activeIndex + 1) % profile.workProjects.length;
    setActiveProject(profile.workProjects[next]);
  }, [activeIndex]);

  const onPrev = useCallback(() => {
    const prev = (activeIndex - 1 + profile.workProjects.length) % profile.workProjects.length;
    setActiveProject(profile.workProjects[prev]);
  }, [activeIndex]);

  const fadeUp = reduced
    ? {}
    : { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-80px" } };

  return (
    <section id="work" className="px-6 py-24 lg:pl-24 lg:pr-12">
      <motion.p
        {...fadeUp}
        transition={{ duration: 0.5 }}
        className="small-caps mb-2 text-xs font-semibold tracking-widest"
        style={{ color: "var(--muted)" }}
      >
        Work
      </motion.p>
      <div className="hairline mb-10" />

      {/* Asymmetric grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {profile.workProjects.map((project, i) => (
          <ProjectCard
            key={project.title}
            project={project}
            highlighted={i === 0}
            onClick={() => setActiveProject(project)}
          />
        ))}
      </div>

      {/* Museum placard modal */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onNext={onNext}
        onPrev={onPrev}
      />
    </section>
  );
}
