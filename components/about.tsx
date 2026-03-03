"use client"

import { Cpu, Lightbulb, Zap } from "lucide-react"
import { StaggerContainer, StaggerItem } from "./reveal"
import { SectionHeading } from "./section-heading"

const highlights = [
  {
    icon: Cpu,
    title: "AI Product Strategy",
    desc: "Identifying high-impact AI use cases through user interviews, competitive analysis, and workflow audits. Translating AI capabilities into clear product roadmaps.",
  },
  {
    icon: Lightbulb,
    title: "LLM Interaction Design",
    desc: "Designing prompt structures, feedback loops, and evaluation metrics to ensure reliable, controllable AI outputs aligned with business goals.",
  },
  {
    icon: Zap,
    title: "Data-Driven Iteration",
    desc: "Running MVP experiments, defining success metrics, and iterating based on user behavior data to continuously improve AI product performance.",
  },
]

export function About() {
  return (
    <section id="about" className="relative px-6 py-32">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          tag="// AI Product Manager"
          title={
            <>
              Designing AI Products
              <br />
              from <span className="text-primary">Problem Definition</span> to{" "}
              <span className="text-primary">Measurable Impact</span>
            </>
          }
          description="AI Product Manager with hands-on experience in defining LLM-powered solutions, conducting user research, designing prompt architectures, and shipping MVPs. Focused on translating emerging AI capabilities into scalable, data-driven products that solve real business problems."
        />

        <StaggerContainer className="mt-16 grid gap-6 md:grid-cols-3" stagger={0.15} delayStart={0.1}>
          {highlights.map((item) => (
            <StaggerItem key={item.title}>
              <div className="glass group relative overflow-hidden rounded-xl p-8 transition-all duration-500 hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_0_40px_oklch(0.65_0.18_230/0.12)]">
                {/* Hover glow overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/0 transition-all duration-500 group-hover:from-primary/5 group-hover:to-transparent" />

                <div className="relative">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 transition-all duration-300 group-hover:border-primary/40 group-hover:shadow-[0_0_20px_oklch(0.65_0.18_230/0.2)]">
                    <item.icon size={22} className="text-primary" />
                  </div>
                  <h3 className="mb-3 text-base font-semibold tracking-tight text-foreground">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
