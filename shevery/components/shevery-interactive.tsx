"use client"

import { useState } from "react"
import { repository, screenshots } from "../lib/shevery-data"

export function Screenshots({ basePath }: { basePath: string }) {
  const [selected, setSelected] = useState(0)
  const [direction, setDirection] = useState<"next" | "previous">("next")
  const screen = screenshots[selected]

  return (
    <div className="showcase" id="screenshots">
      <div className="stage" data-direction={direction} aria-live="polite">
        <svg className="gallery-shapes" viewBox="0 0 460 420" aria-hidden="true">
          <path className="gallery-flower" d="M230 36C274 36 289 64 296 103C303 139 321 141 356 142C398 143 418 172 418 210C418 249 397 275 356 277C320 279 303 282 296 317C288 357 273 384 230 384C187 384 172 357 164 317C157 282 140 279 104 277C63 275 42 249 42 210C42 172 62 143 104 142C139 141 157 139 164 103C171 64 186 36 230 36Z" />
          <rect className="gallery-pill" x="42" y="276" width="135" height="61" rx="30.5" />
          <path className="gallery-spark" d="M378 56Q381 96 421 99Q381 102 378 142Q375 102 335 99Q375 96 378 56Z" />
        </svg>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img key={screen.id} src={`${basePath}/${screen.id}.webp`} alt={screen.alt} fetchPriority={selected === 0 ? "high" : "auto"} />
      </div>
      <div className="screen-picker" role="group" aria-label="Choose an app screenshot">
        {screenshots.map(({ id, label }, index) => (
          <button key={id} type="button" aria-pressed={index === selected} onClick={() => {
            if (selected === index) return
            setDirection(index > selected ? "next" : "previous")
            setSelected(index)
          }}>
            {label}
          </button>
        ))}
      </div>
      <p className="screen-note">Screenshots from an earlier version</p>
      <a className="screenshot-source" href={`${repository}/blob/main/screenshots/${screen.id}.png`}>Full-size screenshot</a>
    </div>
  )
}
