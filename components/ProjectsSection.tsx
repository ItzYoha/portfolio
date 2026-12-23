"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Github, Layers } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { portfolioData, type ProjectCategory } from "@/data/portfolio";

type FilterOption = "All" | ProjectCategory;

const FILTERS: FilterOption[] = ["All", "Full-Stack", "AI"];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const { projects } = portfolioData;

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return projects.items;
    return projects.items.filter((project) =>
      project.categories.includes(activeFilter)
    );
  }, [activeFilter, projects.items]);

  return (
    <section
      id="projects"
      className="relative border-b border-[#262626]/80 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end">
          <SectionHeader
            index={projects.index}
            eyebrow={projects.eyebrow}
            headline={projects.headline}
            className="mb-0 min-w-0 flex-1"
          />

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex self-start rounded-lg border border-[#262626] bg-[#141414] p-1 md:self-auto"
          >
            {FILTERS.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(filter)}
                  className={`relative rounded-md px-4 py-2 font-mono text-xs font-medium transition-colors duration-200 ${
                    isSelected
                      ? "text-[#F5F5F5]"
                      : "text-[#A3A3A3] hover:text-[#F5F5F5]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute inset-0 rounded-md bg-[#E11D48]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const spanClass =
                filteredProjects.length === 4
                  ? index === 0 || index === 3
                    ? "lg:col-span-7"
                    : "lg:col-span-5"
                  : "lg:col-span-6";

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 18, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{
                    duration: 0.4,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`card-surface group relative flex flex-col justify-between overflow-hidden rounded-xl p-7 sm:p-8 ${spanClass}`}
                >
                  <div
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#E11D48] via-[#F43F5E] to-transparent transition-transform duration-300 group-hover:scale-x-100"
                    aria-hidden="true"
                  />

                  <div
                    className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#E11D48]/6 blur-2xl transition-opacity duration-300 group-hover:bg-[#E11D48]/14"
                    aria-hidden="true"
                  />

                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        {project.categories.map((cat) => (
                          <span
                            key={cat}
                            className="inline-flex items-center gap-1.5 rounded border border-[#E11D48]/35 bg-[#E11D48]/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#F43F5E]"
                          >
                            {cat}
                          </span>
                        ))}
                        <span className="font-mono text-[11px] tracking-wider text-[#737373]">
                          // {project.metricLabel}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-[#737373]">
                        {project.year}
                      </span>
                    </div>

                    <h3 className="mt-5 text-2xl font-semibold tracking-[-0.025em] text-[#F5F5F5] sm:text-[1.65rem]">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#A3A3A3] sm:text-[15px]">
                      {project.summary}
                    </p>

                    <ul className="mt-5 space-y-2 border-l border-[#262626] pl-4">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[#D4D4D4] sm:text-[13px]"
                        >
                          <Layers className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E11D48]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 border-t border-[#262626] pt-6">
                    <ul
                      aria-label={`${project.title} technology stack`}
                      className="flex flex-wrap gap-1.5"
                    >
                      {project.tech.map((techItem) => (
                        <li
                          key={techItem}
                          className="rounded border border-[#262626] bg-[#0A0A0A] px-2.5 py-1 font-mono text-[11px] text-[#D4D4D4]"
                        >
                          {techItem}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md bg-[#E11D48] px-4 py-2 text-xs font-medium text-[#F5F5F5] transition-colors duration-200 hover:bg-[#DC2626]"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
