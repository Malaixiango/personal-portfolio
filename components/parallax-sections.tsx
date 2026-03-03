"use client"

import { About } from "./about"
import { Projects } from "./projects"
import { Process } from "./process"
import { Contact } from "./contact"
import { Parallax } from "./parallax"

export function ParallaxSections() {
  return (
    <>
      <Parallax offset={30}>
        <About />
      </Parallax>

      <Parallax offset={35}>
        <Projects />
      </Parallax>

      <Parallax offset={25}>
        <Process />
      </Parallax>

      <Parallax offset={20}>
        <Contact />
      </Parallax>
    </>
  )
}
