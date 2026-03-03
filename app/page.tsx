import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"

import { Footer } from "@/components/footer"
import { AnimatedGrid } from "@/components/animated-grid"
import { FloatingLights } from "@/components/floating-lights"
import { AmbientGradient } from "@/components/ambient-gradient"
import { ParallaxSections } from "@/components/parallax-sections"

export default function Home() {
  return (
    <>
      {/* Fixed background layers — stacked z-0 */}
      <AnimatedGrid />
      <AmbientGradient />
      <FloatingLights />

      {/* Content with parallax-wrapped sections */}
      <main className="relative z-10 min-h-screen">
        <Navbar />
        <Hero />
        <ParallaxSections />
        <Footer />
      </main>
    </>
  )
}
