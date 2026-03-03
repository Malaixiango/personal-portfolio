"use client"

import { Rocket, RefreshCw, CheckCircle2, Sparkles } from "lucide-react"
import { StaggerContainer, StaggerItem } from "./reveal"
import { SectionHeading } from "./section-heading"

const steps = [
  {
    icon: Sparkles,
    phase: "01",
    title: "Problem Framing",
    description:
      "Define the real user pain point before applying AI. Conduct user interviews, workflow audits, and impact analysis to ensure the problem is worth solving.",
  },
  {
    icon: Rocket,
    phase: "02",
    title: "AI Capability Mapping",
    description:
      "Evaluate whether LLMs or other AI models can reliably solve the problem. Define system boundaries, risk factors, and fallback mechanisms.",
  },
  {
    icon: RefreshCw,
    phase: "03",
    title: "Prompt & Interaction Design",
    description:
      "Design structured prompts, output constraints, and feedback loops to improve controllability and consistency. Establish measurable evaluation criteria.",
  },
  {
    icon: CheckCircle2,
    phase: "04",
    title: "Evaluation & Iteration",
    description:
      "Define quantitative success metrics (accuracy, latency, retention). Run experiments, analyze failure cases, and iterate toward scalable deployment.",
  },
]

export function Process() {
  return (
    <section id="process" className="relative px-6 py-32">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          tag="// AI Product Framework"
          title="How I Build AI Products"
        />

        <div className="relative mt-16">
          {/* Glowing timeline line */}
          <div className="absolute left-[23px] top-0 hidden h-full w-px md:block">
            <div className="h-full w-full bg-gradient-to-b from-primary/40 via-primary/20 to-transparent" />
          </div>

          <StaggerContainer className="space-y-10" stagger={0.12} delayStart={0.1}>
            {steps.map((step) => (
              <StaggerItem key={step.phase} direction="left">
                <div className="group relative flex gap-6">
                  {/* Timeline node with glow */}
                  <div className="relative z-10 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border border-border bg-secondary transition-all duration-500 group-hover:border-primary/50 group-hover:bg-primary/10 group-hover:shadow-[0_0_25px_oklch(0.65_0.18_230/0.25)]">
                    <step.icon size={20} className="text-muted-foreground transition-colors duration-300 group-hover:text-primary" />
                  </div>

                  {/* Content card */}
                  <div className="glass flex-1 overflow-hidden rounded-xl p-6 transition-all duration-500 group-hover:border-primary/30 group-hover:shadow-[0_0_30px_oklch(0.65_0.18_230/0.08)]">
                    <div className="mb-2 flex items-center gap-3">
                      <span className="font-mono text-2xl font-bold tracking-tight text-primary/30">
                        {step.phase}
                      </span>
                      <span className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
                    </div>
                    <h3 className="mb-2 text-lg font-bold tracking-tight text-foreground">{step.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  )
}
