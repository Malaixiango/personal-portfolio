"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ExternalLink, BrainCircuit, Layers } from "lucide-react"
import { StaggerContainer, StaggerItem } from "./reveal"
import { SectionHeading } from "./section-heading"

const projects = [
  {
    id: 1,
    icon: BrainCircuit,
    title: "AI Workflow Copilot",
    tagline: "LLM-Driven Enterprise Efficiency Platform",
    tags: ["AI Strategy", "User Research", "Prompt Design", "Product Roadmap"],
    description:
      "Led the design of an AI workflow assistant aimed at reducing repetitive operational tasks in mid-size enterprises. Identified inefficiencies through user interviews and process audits, and defined an LLM-based solution to automate task decomposition and execution.",
    highlights: [
      "Conducted 15+ user interviews to define high-frequency automation scenarios",
      "Designed prompt architecture and evaluation metrics for output accuracy",
      "Reduced manual workflow time by 65% in pilot testing",
      "Collaborated with engineering to ship MVP in 8 weeks",
    ],
    accentHue: 230,
  },
  {
    id: 2,
    icon: Layers,
    title: "Generative Design Assistant",
    tagline: "From Natural Language to Production UI",
    tags: ["AI Product Design", "User Validation", "MVP Testing", "Growth"],
    description:
      "Designed and validated a generative AI tool that transforms natural language product requirements into production-ready UI components. Focused on reducing communication cost between product, design, and engineering teams.",
    highlights: [
      "Identified 40% design-dev handoff inefficiency via internal audit",
      "Defined user journey and core interaction flow",
      "Launched beta with 120+ users, achieving 78% retention in 30 days",
      "Iterated prompt refinement system to improve output usability by 32%",
    ],
    accentHue: 200,
  },
]

function ProjectCard({
  project,
  isExpanded,
  onToggle,
}: {
  project: (typeof projects)[0]
  isExpanded: boolean
  onToggle: () => void
}) {
  return (
    <motion.div
      onClick={onToggle}
      whileHover={{ y: -8, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className="group relative cursor-pointer"
    >
      {/* Outer glow layer - visible on hover */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-700 group-hover:opacity-100"
        style={{
          background: `linear-gradient(135deg, oklch(0.65 0.18 ${project.accentHue} / 0.4), transparent 40%, transparent 60%, oklch(0.7 0.15 ${project.accentHue + 30} / 0.3))`,
          filter: "blur(1px)",
        }}
      />

      {/* Animated border glow */}
      <div
        className="pointer-events-none absolute -inset-[1px] rounded-2xl opacity-0 transition-opacity duration-700 group-hover:opacity-100"
        style={{
          background: `conic-gradient(from 0deg, transparent 0%, oklch(0.65 0.18 ${project.accentHue} / 0.5) 10%, transparent 20%, transparent 50%, oklch(0.7 0.15 ${project.accentHue + 30} / 0.4) 60%, transparent 70%)`,
          animation: "spin 6s linear infinite",
          filter: "blur(1px)",
        }}
      />

      {/* Card body */}
      <div
        className="relative overflow-hidden rounded-2xl transition-shadow duration-700"
        style={{
          background: "oklch(0.1 0.02 260 / 0.7)",
          backdropFilter: "blur(24px) saturate(1.4)",
          WebkitBackdropFilter: "blur(24px) saturate(1.4)",
          border: "1px solid oklch(0.28 0.04 260 / 0.3)",
          boxShadow: `
            0 4px 24px oklch(0 0 0 / 0.4),
            0 1px 2px oklch(0 0 0 / 0.3),
            inset 0 1px 0 oklch(1 0 0 / 0.03)
          `,
        }}
      >
        {/* Inner highlight - top edge */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-foreground/10 to-transparent" />

        {/* Hover ambient fill */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          style={{
            background: `radial-gradient(ellipse 80% 60% at 50% 0%, oklch(0.65 0.18 ${project.accentHue} / 0.06), transparent 70%)`,
          }}
        />

        {/* Corner glow blobs */}
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-0 blur-3xl transition-all duration-700 group-hover:opacity-60"
          style={{ background: `oklch(0.65 0.18 ${project.accentHue} / 0.12)` }}
        />
        <div
          className="pointer-events-none absolute -bottom-20 -left-20 h-48 w-48 rounded-full opacity-0 blur-3xl transition-all duration-700 group-hover:opacity-40"
          style={{ background: `oklch(0.7 0.15 ${project.accentHue + 30} / 0.08)` }}
        />

        {/* Content */}
        <div className="relative p-8 lg:p-10">
          {/* Icon */}
          <div
            className="mb-8 flex h-14 w-14 items-center justify-center rounded-xl transition-all duration-500 group-hover:scale-105"
            style={{
              background: `oklch(0.65 0.18 ${project.accentHue} / 0.1)`,
              border: `1px solid oklch(0.65 0.18 ${project.accentHue} / 0.2)`,
              boxShadow: `0 0 0 oklch(0.65 0.18 ${project.accentHue} / 0)`,
            }}
          >
            <div className="transition-all duration-500 group-hover:drop-shadow-[0_0_10px_oklch(0.65_0.18_230/0.5)]">
              <project.icon size={26} className="text-primary" />
            </div>
          </div>

          {/* Title + tagline */}
          <h3 className="mb-2 text-2xl font-bold tracking-tight text-foreground lg:text-3xl">
            {project.title}
          </h3>
          <p className="mb-6 font-mono text-sm tracking-wide text-muted-foreground">
            {project.tagline}
          </p>

          {/* Tags */}
          <div className="mb-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full px-3 py-1 text-xs font-medium tracking-wide transition-colors duration-300 group-hover:text-foreground/90"
                style={{
                  background: "oklch(0.18 0.02 260 / 0.6)",
                  border: "1px solid oklch(0.28 0.04 260 / 0.4)",
                  color: "oklch(0.7 0.03 250)",
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* CTA */}
          <div className="flex items-center gap-2 text-xs font-medium text-primary/60 transition-all duration-300 group-hover:gap-3 group-hover:text-primary">
            <span>
              {isExpanded ? "Collapse Case Study" : "View Case Study"}
            </span>
            <ExternalLink
              size={12}
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            />
          </div>

          {/* Expanded details */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="overflow-hidden"
              >
                <div className="mt-8 border-t pt-8" style={{ borderColor: "oklch(0.28 0.04 260 / 0.3)" }}>
                  <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                  <ul className="space-y-3">
                    {project.highlights.map((h, i) => (
                      <motion.li
                        key={h}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1, duration: 0.3 }}
                        className="flex items-start gap-3 text-sm text-foreground/80"
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full"
                          style={{
                            background: `oklch(0.65 0.18 ${project.accentHue})`,
                            boxShadow: `0 0 8px oklch(0.65 0.18 ${project.accentHue} / 0.6)`,
                          }}
                        />
                        {h}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  )
}

export function Projects() {
  const [expandedId, setExpandedId] = useState<number | null>(null)

  return (
    <section id="projects" className="relative px-6 py-40">
      {/* Section ambient glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, oklch(0.55 0.15 280 / 0.07), transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-5xl">
        <SectionHeading tag="// Case Studies" title="AI Product Experience" />

        <StaggerContainer className="mt-16 grid gap-10 md:grid-cols-2" stagger={0.2} delayStart={0.15}>
          {projects.map((project) => (
            <StaggerItem key={project.id}>
              <ProjectCard
                project={project}
                isExpanded={expandedId === project.id}
                onToggle={() =>
                  setExpandedId(expandedId === project.id ? null : project.id)
                }
              />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
