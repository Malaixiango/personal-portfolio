"use client"

import { motion } from "framer-motion"

/* ── ambient blobs that drift around the page ────────────── */
const ambientLights = [
  { x: "10%", y: "8%",  w: 520, h: 520, hue: 230, opacity: 0.07, dur: 22, dx: 50,  dy: -40 },
  { x: "78%", y: "18%", w: 440, h: 440, hue: 200, opacity: 0.06, dur: 26, dx: -40, dy: 50  },
  { x: "45%", y: "50%", w: 650, h: 650, hue: 260, opacity: 0.05, dur: 30, dx: 30,  dy: -30 },
  { x: "18%", y: "72%", w: 380, h: 380, hue: 210, opacity: 0.06, dur: 24, dx: -35, dy: 40  },
  { x: "72%", y: "65%", w: 480, h: 480, hue: 240, opacity: 0.05, dur: 28, dx: 45,  dy: -45 },
]

/* ── corner accent glows that stay pinned ────────────────── */
const cornerGlows = [
  { pos: "top-0 left-0",     w: 360, h: 360, hue: 230, opacity: 0.08, angle: "135deg" },
  { pos: "top-0 right-0",    w: 300, h: 300, hue: 200, opacity: 0.06, angle: "225deg" },
  { pos: "bottom-0 left-0",  w: 280, h: 280, hue: 260, opacity: 0.05, angle: "45deg"  },
  { pos: "bottom-0 right-0", w: 340, h: 340, hue: 210, opacity: 0.07, angle: "315deg" },
]

export function FloatingLights() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Drifting ambient blobs */}
      {ambientLights.map((l, i) => (
        <motion.div
          key={`amb-${i}`}
          className="absolute rounded-full"
          style={{
            left: l.x,
            top: l.y,
            width: l.w,
            height: l.h,
            background: `radial-gradient(circle, oklch(0.65 0.18 ${l.hue} / ${l.opacity}), transparent 70%)`,
            filter: `blur(${l.w * 0.12}px)`,
          }}
          animate={{
            x: [0, l.dx, -l.dx * 0.7, l.dx * 0.5, 0],
            y: [0, l.dy, -l.dy * 0.6, l.dy * 0.3, 0],
            scale: [1, 1.1, 0.92, 1.06, 1],
          }}
          transition={{
            duration: l.dur,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 2.5,
          }}
        />
      ))}

      {/* Corner accent glows -- subtle, fixed position */}
      {cornerGlows.map((c, i) => (
        <motion.div
          key={`corner-${i}`}
          className={`absolute ${c.pos}`}
          animate={{
            opacity: [c.opacity * 0.6, c.opacity, c.opacity * 0.6],
            scale: [1, 1.08, 1],
          }}
          transition={{
            duration: 8 + i * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 1.5,
          }}
          style={{
            width: c.w,
            height: c.h,
            background: `radial-gradient(circle at ${c.angle === "135deg" ? "0% 0%" : c.angle === "225deg" ? "100% 0%" : c.angle === "45deg" ? "0% 100%" : "100% 100%"}, oklch(0.6 0.16 ${c.hue} / ${c.opacity}), transparent 70%)`,
            filter: "blur(60px)",
          }}
        />
      ))}
    </div>
  )
}
