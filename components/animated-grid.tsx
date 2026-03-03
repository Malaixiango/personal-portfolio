"use client"

import { useEffect, useRef } from "react"

/**
 * Minimal animated grid overlay. Uses a fixed viewport-size canvas and
 * offsets the drawing by scroll position so lines appear to cover the
 * full page while only rasterising a single screen at a time.
 */
export function AnimatedGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let raf: number
    let time = 0
    const dpr = Math.min(window.devicePixelRatio, 2)

    const resize = () => {
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener("resize", resize)

    const spacing = 100

    const draw = () => {
      time += 0.0012
      const w = window.innerWidth
      const h = window.innerHeight
      const scrollY = window.scrollY
      ctx.clearRect(0, 0, w, h)

      // Offset calculations so grid aligns globally
      const offsetY = scrollY % spacing
      const firstRow = Math.floor(scrollY / spacing)
      const cols = Math.ceil(w / spacing) + 1
      const rows = Math.ceil(h / spacing) + 2

      // Vertical lines
      for (let i = 0; i < cols; i++) {
        const x = i * spacing
        const wave = Math.sin(time * 0.8 + i * 0.22) * 0.5 + 0.5
        const alpha = 0.018 + wave * 0.018
        ctx.strokeStyle = `rgba(100,180,255,${alpha})`
        ctx.lineWidth = 0.5
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, h)
        ctx.stroke()
      }

      // Horizontal lines
      for (let j = 0; j < rows; j++) {
        const y = j * spacing - offsetY
        const globalJ = firstRow + j
        const wave = Math.sin(time * 0.6 + globalJ * 0.22) * 0.5 + 0.5
        const alpha = 0.018 + wave * 0.018
        ctx.strokeStyle = `rgba(100,180,255,${alpha})`
        ctx.lineWidth = 0.5
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(w, y)
        ctx.stroke()
      }

      // Intersection pulse dots
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const globalJ = firstRow + j
          const pulse = Math.sin(time * 2 + i * 0.35 + globalJ * 0.35) * 0.5 + 0.5
          if (pulse > 0.8) {
            const x = i * spacing
            const y = j * spacing - offsetY
            const a = (pulse - 0.8) * 1.8
            // Glow
            const grad = ctx.createRadialGradient(x, y, 0, x, y, 7)
            grad.addColorStop(0, `rgba(120,200,255,${a * 0.25})`)
            grad.addColorStop(1, "rgba(120,200,255,0)")
            ctx.fillStyle = grad
            ctx.beginPath()
            ctx.arc(x, y, 7, 0, Math.PI * 2)
            ctx.fill()
            // Core
            ctx.fillStyle = `rgba(170,215,255,${a * 0.7})`
            ctx.beginPath()
            ctx.arc(x, y, 1, 0, Math.PI * 2)
            ctx.fill()
          }
        }
      }

      raf = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      window.removeEventListener("resize", resize)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0"
      aria-hidden="true"
    />
  )
}
