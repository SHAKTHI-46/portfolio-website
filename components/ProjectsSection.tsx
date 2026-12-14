"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  ADDITIONAL_PROJECTS,
  FEATURED_PROJECTS,
  PROJECT_FILTERS,
  type ProjectCategory,
} from "@/lib/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<"All Projects" | ProjectCategory>(
    "All Projects"
  );

  const filteredFeatured =
    activeFilter === "All Projects"
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.categories.includes(activeFilter));

  const filteredAdditional =
    activeFilter === "All Projects"
      ? ADDITIONAL_PROJECTS
      : ADDITIONAL_PROJECTS.filter((p) => p.categories.includes(activeFilter));

  return (
    <section id="projects" className="border-b border-[#E5E5E5] bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4353FF]">
                Selected Work
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] text-[#171717] sm:text-5xl">
                Projects Built for Real Businesses &amp; Products
              </h2>
            </div>

            <Link
              href="/#contact"
              className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-[#171717] px-5 py-2.5 text-xs font-semibold text-[#171717] transition-colors hover:bg-[#171717] hover:text-white"
            >
              Discuss a Similar Project
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        {/* Category Filter Pills */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="mt-10 flex flex-wrap gap-2"
        >
          {PROJECT_FILTERS.map((filter) => {
            const isSelected = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveFilter(filter)}
                className={`min-h-10 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  isSelected
                    ? "bg-[#4353FF] text-white"
                    : "border border-[#E5E5E5] bg-[#F7F6F2] text-[#686868] hover:border-[#171717] hover:text-[#171717]"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Editorial Varied-Size Grid for Featured Projects */}
        {filteredFeatured.length > 0 && (
          <motion.div layout className="mt-12 grid gap-8 lg:grid-cols-12">
            <AnimatePresence mode="popLayout">
              {filteredFeatured.map((project, index) => {
                const isFirstLarge = index === 0 && filteredFeatured.length >= 2;
                const colClass = isFirstLarge
                  ? "lg:col-span-7"
                  : index === 1 && filteredFeatured.length >= 2
                    ? "lg:col-span-5"
                    : "lg:col-span-12";
                return (
                  <motion.div
                    key={project.slug}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    transition={{ duration: 0.28 }}
                    className={colClass}
                  >
                    <ProjectCard project={project} large={isFirstLarge} />
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Editorial Grid for GrocerPulse AI, EV Charger Locator & Engineering Projects */}
        {filteredAdditional.length > 0 && (
          <div className="mt-16 border-t border-[#E5E5E5] pt-14">
            <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF7043]">
                  Product &amp; Engineering Archive
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#171717]">
                  GrocerPulse AI, EV Charger Locator &amp; Technical Builds
                </h3>
              </div>
              <p className="text-xs text-[#686868]">
                Honest stage labels — no fabricated live demos or metrics.
              </p>
            </div>

            <motion.div layout className="grid gap-6 md:grid-cols-12">
              <AnimatePresence mode="popLayout">
                {filteredAdditional.map((project, index) => {
                  const spanClass =
                    index === 0 ? "md:col-span-7" : index === 1 ? "md:col-span-5" : "md:col-span-4";
                  return (
                    <motion.article
                      key={project.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.22 }}
                      className={`agency-card flex flex-col justify-between rounded-3xl p-7 ${spanClass}`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-semibold text-[#4353FF]">
                            {project.accentLabel}
                          </span>
                          <span className="rounded-full border border-[#E5E5E5] bg-[#F7F6F2] px-3 py-0.5 text-[11px] font-semibold text-[#171717]">
                            {project.status}
                          </span>
                        </div>

                        <h4 className="mt-4 font-display text-xl font-bold text-[#171717]">
                          {project.title}
                        </h4>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#686868]">
                          {project.description}
                        </p>
                      </div>

                      <div className="mt-6">
                        <ul className="flex flex-wrap gap-1.5">
                          {project.technologies.map((tech) => (
                            <li
                              key={tech}
                              className="rounded-full border border-[#E5E5E5] bg-[#F7F6F2] px-2.5 py-1 text-[11px] font-medium text-[#171717]"
                            >
                              {tech}
                            </li>
                          ))}
                        </ul>
                        <p className="mt-4 border-t border-[#E5E5E5] pt-3 text-[11px] text-[#686868]">
                          {project.note}
                        </p>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </div>
        )}

        {filteredFeatured.length === 0 && filteredAdditional.length === 0 && (
          <div className="mt-10 rounded-2xl border border-[#E5E5E5] bg-[#F7F6F2] p-8 text-center text-sm text-[#686868]">
            No projects match this filter yet.
          </div>
        )}
      </div>
    </section>
  );
}
