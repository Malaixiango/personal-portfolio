"use client"

import { motion } from "framer-motion"
import { ArrowDown } from "lucide-react"
import { useEffect, useRef, useCallback } from "react"

/* ── floating particle canvas ────────────────────────────── */
function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const init = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let raf: number
    const dpr = Math.min(window.devicePixelRatio, 2)

    const resize = () => {
      canvas.width = canvas.offsetWidth * dpr
      canvas.height = canvas.offsetHeight * dpr
      ctx.scale(dpr, dpr)
    }
    resize()
    window.addEventListener("resize", resize)

    const count = 60
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.offsetWidth,
      y: Math.random() * canvas.offsetHeight,
      r: Math.random() * 1.6 + 0.4,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      alpha: Math.random() * 0.5 + 0.15,
      pulse: Math.random() * Math.PI * 2,
    }))

    const draw = () => {
      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight)
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight

      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        p.pulse += 0.012
        if (p.x < 0) p.x = w
        if (p.x > w) p.x = 0
        if (p.y < 0) p.y = h
        if (p.y > h) p.y = 0

        const a = p.alpha * (0.6 + Math.sin(p.pulse) * 0.4)

        /* soft glow behind */
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 6)
        grad.addColorStop(0, `rgba(120,200,255,${a * 0.35})`)
        grad.addColorStop(1, `rgba(120,200,255,0)`)
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r * 6, 0, Math.PI * 2)
        ctx.fill()

        /* bright core */
        ctx.fillStyle = `rgba(180,220,255,${a})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }
      raf = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      window.removeEventListener("resize", resize)
      cancelAnimationFrame(raf)
    }
  }, [])

  useEffect(() => {
    const cleanup = init()
    return cleanup
  }, [init])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  )
}

/* ── animated gradient glow ─────────────────────────────── */
function GradientGlow() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {/* Primary central glow — large, slow breathing */}
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2.4, ease: "easeOut" }}
        className="absolute left-1/2 top-[45%] -translate-x-1/2 -translate-y-1/2"
      >
        <motion.div
          animate={{
            scale: [1, 1.12, 1],
            opacity: [0.8, 1, 0.8],
          }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="h-[900px] w-[900px] lg:h-[1100px] lg:w-[1100px]"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 50%, oklch(0.6 0.2 230 / 0.22) 0%, oklch(0.55 0.15 260 / 0.10) 35%, transparent 70%)",
            filter: "blur(10px)",
          }}
        />
      </motion.div>

      {/* Secondary orbital glow — top‑right, rotating hue feel */}
      <motion.div
        animate={{
          x: [0, 50, -30, 0],
          y: [0, -40, 20, 0],
          opacity: [0.5, 0.85, 0.5],
          scale: [1, 1.15, 0.95, 1],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[8%] top-[12%] h-[420px] w-[420px]"
        style={{
          background: "radial-gradient(circle, oklch(0.72 0.16 200 / 0.16), transparent 70%)",
          filter: "blur(50px)",
        }}
      />

      {/* Tertiary orbital glow — bottom‑left */}
      <motion.div
        animate={{
          x: [0, -40, 30, 0],
          y: [0, 30, -30, 0],
          opacity: [0.4, 0.7, 0.4],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        className="absolute bottom-[15%] left-[5%] h-[360px] w-[360px]"
        style={{
          background: "radial-gradient(circle, oklch(0.5 0.18 280 / 0.12), transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* Tight headline halo — sits right behind the text for extra drama */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 1.8 }}
        className="absolute left-1/2 top-[45%] -translate-x-1/2 -translate-y-1/2"
      >
        <motion.div
          animate={{
            opacity: [0.6, 1, 0.6],
            scale: [1, 1.06, 1],
          }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="h-[200px] w-[700px] lg:h-[260px] lg:w-[1000px]"
          style={{
            background:
              "radial-gradient(ellipse 100% 80% at 50% 50%, oklch(0.65 0.22 230 / 0.18) 0%, transparent 70%)",
            filter: "blur(30px)",
          }}
        />
      </motion.div>
    </div>
  )
}

/* ── letter-by-letter animation ─────────────────────────── */
const letterVariants = {
  hidden: { opacity: 0, y: 80, filter: "blur(16px)", scale: 0.85 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    scale: 1,
    transition: {
      delay: 0.8 + i * 0.055,
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
}

const name = "Zhijie Liu"

/* ── hero section ───────────────────────────────────────── */
export function Hero() {
  return (
    <section className="relative flex min-h-[110vh] items-center justify-center overflow-hidden px-6">
      <GradientGlow />
      <ParticleField />

      {/* Scanline overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.012]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(100,180,255,0.25) 2px, rgba(100,180,255,0.25) 3px)",
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-6xl text-center">
        {/* Overline tag */}
        <motion.p
          initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 0.3, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 font-mono text-[11px] tracking-[0.5em] text-primary/70 uppercase md:mb-10 lg:mb-12"
        >
          {"// Designing AI Systems"}
        </motion.p>

        {/* Headline — extremely large, per‑letter entrance */}
        <h1 className="text-glow mb-6 text-[clamp(3.5rem,12vw,11rem)] font-bold leading-[0.9] tracking-tighter text-foreground md:mb-8">
          {name.split("").map((char, i) => (
            <motion.span
              key={i}
              custom={i}
              variants={letterVariants}
              initial="hidden"
              animate="visible"
              className="inline-block"
              style={char === " " ? { width: "0.22em" } : {}}
            >
              {char}
            </motion.span>
          ))}
        </h1>

        {/* Animated divider line */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ delay: 1.5, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-8 h-px w-56 origin-center md:mb-10 lg:w-72"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, oklch(0.65 0.18 230 / 0.7) 30%, oklch(0.7 0.15 200 / 0.9) 50%, oklch(0.65 0.18 230 / 0.7) 70%, transparent 100%)",
            boxShadow: "0 0 12px oklch(0.65 0.18 230 / 0.4)",
          }}
        />

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 1.4, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 font-mono text-lg tracking-[0.15em] text-muted-foreground md:mb-20 md:text-xl lg:text-2xl"
        >
          AI Product Manager
          <br />  
          Designing Intelligent Systems That Deliver Real-World Value
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <a
            href="#projects"
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-2xl border border-primary/20 bg-primary/[0.04] px-10 py-5 text-sm font-medium text-primary transition-all duration-600 hover:border-primary/50 hover:bg-primary/[0.08] hover:shadow-[0_0_50px_oklch(0.65_0.18_230/0.2)]"
          >
            {/* Shine sweep on hover */}
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-primary/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            <span className="relative uppercase tracking-[0.25em]">View Product Cases</span>
            <ArrowDown size={16} className="relative transition-transform duration-400 group-hover:translate-y-1.5" />
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator — more breathing room from bottom */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.6, duration: 0.8 }}
        className="absolute bottom-14 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-11 w-6 items-start justify-center rounded-full border border-primary/15 pt-2"
        >
          <motion.div
            animate={{ opacity: [0.2, 1, 0.2], height: [4, 10, 4] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            className="w-0.5 rounded-full bg-primary"
          />
        </motion.div>
      </motion.div>
    </section>
  )
}
