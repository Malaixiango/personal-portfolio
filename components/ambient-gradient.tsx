"use client"

import { motion } from "framer-motion"

/**
 * Full-viewport animated gradient that slowly shifts hue,
 * creating a subtle living background behind the entire page.
 */
export function AmbientGradient() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      {/* Layer 1 -- large slow-moving blob, blue to cyan */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            "radial-gradient(ellipse 80% 60% at 30% 20%, oklch(0.5 0.14 230 / 0.08) 0%, transparent 60%)",
            "radial-gradient(ellipse 80% 60% at 60% 40%, oklch(0.5 0.14 210 / 0.10) 0%, transparent 60%)",
            "radial-gradient(ellipse 80% 60% at 40% 60%, oklch(0.5 0.14 250 / 0.08) 0%, transparent 60%)",
            "radial-gradient(ellipse 80% 60% at 30% 20%, oklch(0.5 0.14 230 / 0.08) 0%, transparent 60%)",
          ],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Layer 2 -- slower complementary blob, purple accent */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            "radial-gradient(ellipse 60% 50% at 70% 70%, oklch(0.45 0.12 270 / 0.05) 0%, transparent 55%)",
            "radial-gradient(ellipse 60% 50% at 40% 30%, oklch(0.45 0.12 240 / 0.06) 0%, transparent 55%)",
            "radial-gradient(ellipse 60% 50% at 60% 50%, oklch(0.45 0.12 260 / 0.05) 0%, transparent 55%)",
            "radial-gradient(ellipse 60% 50% at 70% 70%, oklch(0.45 0.12 270 / 0.05) 0%, transparent 55%)",
          ],
        }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 4,
        }}
      />
    </div>
  )
}
