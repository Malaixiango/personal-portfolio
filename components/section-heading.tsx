"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"

interface SectionHeadingProps {
  tag: string
  title: string | React.ReactNode
  description?: string
  align?: "left" | "center"
}

const ease = [0.22, 1, 0.36, 1] as const

export function SectionHeading({ tag, title, description, align = "left" }: SectionHeadingProps) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-60px 0px" })

  return (
    <div ref={ref} className={align === "center" ? "text-center" : ""}>
      {/* Tag line with dash */}
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={inView ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.5, ease }}
        className="mb-4 font-mono text-xs tracking-[0.3em] text-primary uppercase"
      >
        {tag}
      </motion.p>

      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
        animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined}
        transition={{ duration: 0.7, delay: 0.1, ease }}
        className="text-glow mb-5 text-balance text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl"
      >
        {title}
      </motion.h2>

      {/* Animated underline accent */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={inView ? { scaleX: 1, opacity: 1 } : undefined}
        transition={{ duration: 0.6, delay: 0.25, ease }}
        className={`mb-6 h-px w-20 origin-left bg-gradient-to-r from-primary to-transparent ${align === "center" ? "mx-auto" : ""}`}
      />

      {/* Description */}
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6, delay: 0.3, ease }}
          className={`text-base leading-relaxed text-muted-foreground md:text-lg ${align === "left" ? "max-w-2xl" : "mx-auto max-w-2xl"}`}
        >
          {description}
        </motion.p>
      )}
    </div>
  )
}
