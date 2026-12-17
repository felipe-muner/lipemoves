"use client"

import { useEffect } from "react"

/**
 * The behaviour of the Kurvo template (8B, MIT, see CREDITS.md), ported from
 * its inline script to one effect that cleans up after itself.
 *
 * - always: the bar hides on scroll down and turns solid past the opening, and
 *   the phone menu closes when you pick a link
 * - only when motion is allowed and the browser supports the CSS scroll scenes
 *   (the same test that gates the motion CSS): the ".is-in" entrances, and the
 *   measurements the three "ways to start" cards need to fan out
 *
 * Smooth wheel scrolling comes from LenisScroll, as before.
 */
export function HomeMotion({ rootId }: { rootId: string }) {
  useEffect(() => {
    const root = document.getElementById(rootId)
    if (!root) return
    const live =
      matchMedia("(prefers-reduced-motion: no-preference)").matches &&
      CSS.supports("animation-timeline: view()") &&
      CSS.supports("order: sibling-index()")
    const stops = [startBar(root), ...(live ? [startEntrances(root), startCards(root)] : [])]
    return () => stops.forEach((stop) => stop())
  }, [rootId])
  return null
}

type Stop = () => void

/** Runs `fn` at most once per frame. */
function perFrame(fn: () => void): { queue: () => void; cancel: () => void } {
  let frame = 0
  return {
    queue: () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        fn()
      })
    },
    cancel: () => cancelAnimationFrame(frame),
  }
}

/** Position in the document, ignoring transforms (offsets, not getBoundingClientRect). */
function pagePosition(element: HTMLElement) {
  let x = 0
  let y = 0
  let node: Element | null = element
  while (node instanceof HTMLElement) {
    x += node.offsetLeft
    y += node.offsetTop
    node = node.offsetParent
  }
  return { x, y }
}

function startBar(root: HTMLElement): Stop {
  const bar = root.querySelector<HTMLElement>("#lm-nav")
  if (!bar) return () => {}
  let last = window.scrollY
  let travel = 0

  const update = () => {
    const y = window.scrollY
    const dy = y - last
    last = y
    bar.toggleAttribute("data-solid", y > 400)
    if (y <= 72 || root.querySelector(":popover-open")) {
      bar.removeAttribute("data-8b-hidden")
      travel = 0
      return
    }
    if (Math.sign(dy) !== Math.sign(travel)) travel = 0
    travel += dy
    if (travel > 6) bar.setAttribute("data-8b-hidden", "")
    else if (travel < -6) bar.removeAttribute("data-8b-hidden")
  }
  const { queue, cancel } = perFrame(update)
  const show = () => bar.removeAttribute("data-8b-hidden")
  const closeMenu = (event: MouseEvent) => {
    if (!(event.target instanceof Element)) return
    event.target.closest("a[href]")?.closest<HTMLElement>(":popover-open")?.hidePopover()
  }

  window.addEventListener("scroll", queue, { passive: true })
  bar.addEventListener("focusin", show)
  root.addEventListener("click", closeMenu)
  update()
  return () => {
    cancel()
    window.removeEventListener("scroll", queue)
    bar.removeEventListener("focusin", show)
    root.removeEventListener("click", closeMenu)
  }
}

/** Adds .is-in once an element's top passes its line in the viewport. */
function startEntrances(root: HTMLElement): Stop {
  const all = [...root.querySelectorAll<HTMLElement>("[data-8b-motion]")]
  // "toggle" items (the marks beside the phone) also switch off again on the way back up.
  let pending = all.map((element) => {
    const enter = element.getAttribute("data-8b-enter") ?? ""
    const own = parseFloat(enter)
    return { element, y: 0, at: own >= 0 && own <= 100 ? own / 100 : 0.88, toggles: enter.includes("toggle") }
  })
  const { queue, cancel } = perFrame(() => {
    pending = pending.filter((item) => {
      const below = item.y >= window.scrollY + window.innerHeight * item.at
      item.element.classList.toggle("is-in", !below)
      return below || item.toggles
    })
  })
  const measure = () => {
    for (const item of pending) item.y = pagePosition(item.element).y
    queue()
  }
  const resize = new ResizeObserver(measure)
  resize.observe(root)
  window.addEventListener("scroll", queue, { passive: true })
  measure()
  return () => {
    cancel()
    resize.disconnect()
    window.removeEventListener("scroll", queue)
    all.forEach((element) => element.classList.remove("is-in"))
  }
}

/** Where the three cards sit, so they can start stacked behind the middle one. */
function startCards(root: HTMLElement): Stop {
  const section = root.querySelector<HTMLElement>("#start")
  if (!section) return () => {}
  const measure = () => {
    const base = pagePosition(section)
    for (const card of section.querySelectorAll<HTMLElement>("[data-card]")) {
      section.style.setProperty(`--pricing-${card.dataset.card}-x`, `${pagePosition(card).x - base.x}px`)
      section.style.setProperty(`--pricing-${card.dataset.card}-w`, `${card.offsetWidth}px`)
    }
  }
  const resize = new ResizeObserver(measure)
  resize.observe(section)
  measure()
  return () => resize.disconnect()
}
