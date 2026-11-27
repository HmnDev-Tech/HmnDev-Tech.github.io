"use client"

import { useState } from "react"
import { projects } from "../lib/profile"

const filters = ["All", "Apps", "Tools"] as const
const palettes = [
  { name: "Lilac", accent: "#d9ccff", ink: "#38236a" },
  { name: "Lime", accent: "#d8f694", ink: "#293906" },
  { name: "Peach", accent: "#ffcfb9", ink: "#682e1b" },
] as const

export function Palette() {
  const [selected, setSelected] = useState(0)

  return (
    <div className="palette" role="group" aria-label="Page accent">
      {palettes.map(({ name, accent, ink }, index) => (
        <button key={name} type="button" aria-label={name} title={name}
          aria-pressed={selected === index} style={{ background: accent, color: ink }}
          onClick={() => {
            setSelected(index)
            document.documentElement.style.setProperty("--accent", accent)
            document.documentElement.style.setProperty("--on-accent", ink)
          }}>
          {selected === index && <span aria-hidden="true">✓</span>}
        </button>
      ))}
    </div>
  )
}

export function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All")

  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects">
        {filters.map((option) => (
          <button key={option} type="button" aria-pressed={filter === option} onClick={() => setFilter(option)}>
            {option}
          </button>
        ))}
      </div>
      <div className="projects" key={filter}>
        {projects.filter((project) => filter === "All" || project.group === filter).map((project) => (
          <a key={project.name} href={`https://github.com/HmnDev-Tech/${project.name}`} className="project">
            <span className="project-mark" aria-hidden="true">{project.mark}</span>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <span className="project-link">Repository</span>
          </a>
        ))}
      </div>
    </>
  )
}
