"use client"

import { Mail, Linkedin, ArrowUpRight } from "lucide-react"
import { StaggerContainer, StaggerItem } from "./reveal"
import { SectionHeading } from "./section-heading"

export function Contact() {
  return (
    <section id="contact" className="relative px-6 py-32">
      {/* Background glow */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full opacity-60" style={{ background: "radial-gradient(ellipse, oklch(0.65 0.18 230 / 0.1), transparent 70%)" }} />

      <div className="relative mx-auto max-w-3xl text-center">
        <SectionHeading
          tag="// Hiring AI Product Manager?"
          title="Let's Connect"
          description="Currently exploring AI Product Manager opportunities. Open to discussing product strategy, LLM applications, and scalable AI solutions."
          align="center"
        />

        <StaggerContainer className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row" stagger={0.15} delayStart={0.2}>
          <StaggerItem>
            <a
              href="397632834@qq.com"
              className="glass group flex w-full items-center justify-center gap-3 rounded-xl px-8 py-5 transition-all duration-500 hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_0_40px_oklch(0.65_0.18_230/0.15)] sm:w-auto"
            >
              <Mail size={18} className="text-primary" />
              <span className="text-sm font-medium text-foreground">397632834@qq.com</span>
              <ArrowUpRight size={14} className="text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </StaggerItem>

          <StaggerItem>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="glass group flex w-full items-center justify-center gap-3 rounded-xl px-8 py-5 transition-all duration-500 hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_0_40px_oklch(0.65_0.18_230/0.15)] sm:w-auto"
            >
              <Linkedin size={18} className="text-primary" />
              <span className="text-sm font-medium text-foreground">LinkedIn</span>
              <ArrowUpRight size={14} className="text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </section>
  )
}
