"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"

/**
 * Google Analytics, property "Lipe Moves" (account kpgg). A weekly report is emailed from it.
 *
 * Only the public pages of the live site are counted. Account, dashboard and filming pages never
 * are, also when someone moves there without a page load. Everything after the "?" is cut from the
 * addresses, because some links carry tokens; only campaign tags (utm_…) stay.
 *
 * Page views after the first one are sent from here, so "Page changes based on browser history events" must stay off in
 * the property, or every page would count twice.
 */
const MEASUREMENT_ID = "G-Q2PER9DES7"
const LIVE_HOST = "lipemoves.com"

const PRIVATE_PATHS = [
  "/account",
  "/carousel",
  "/dashboard",
  "/forgot-password",
  "/login",
  "/me",
  "/program/shot-list",
  "/register",
  "/reset-password",
  "/videos",
]

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    [disable: `ga-disable-${string}`]: boolean | undefined
  }
}

function isPrivate(pathname: string) {
  return PRIVATE_PATHS.some((path) => pathname === path || pathname.startsWith(`${path}/`))
}

function publicUrl(href: string) {
  if (!href) return ""
  const url = new URL(href)
  const campaign = new URLSearchParams([...url.searchParams].filter(([key]) => key.startsWith("utm_")))
  const query = campaign.toString()
  return url.origin + url.pathname + (query ? `?${query}` : "")
}

type PageDetails = { page_location: string; page_referrer: string; page_title: string }

function start(details: PageDetails) {
  const dataLayer: unknown[] = (window.dataLayer ??= [])
  // gtag.js only reads real `arguments` objects from the queue, not arrays.
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    dataLayer.push(arguments)
  }
  // Google's script sends the first page view by itself. "set" must come before "js", or that view
  // goes out with the full address.
  window.gtag("set", details)
  window.gtag("js", new Date())
  window.gtag("config", MEASUREMENT_ID, details)

  const script = document.createElement("script")
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`
  document.head.appendChild(script)
}

let lastPage = ""

export function GoogleAnalytics() {
  const pathname = usePathname()

  useEffect(() => {
    if (window.location.hostname !== LIVE_HOST) return

    const hidden = isPrivate(pathname)
    window[`ga-disable-${MEASUREMENT_ID}`] = hidden
    if (hidden) return

    // A moment later the new page's title is in place.
    const timer = setTimeout(() => {
      const page = publicUrl(window.location.href)
      const referrer = lastPage || publicUrl(document.referrer)
      const details: PageDetails = { page_location: page, page_referrer: referrer, page_title: document.title }
      lastPage = page

      if (!window.gtag) {
        start(details)
        return
      }
      // "set" keeps the clean address on the clicks and scrolls of this page too.
      window.gtag("set", details)
      window.gtag("event", "page_view", details)
    }, 300)
    return () => clearTimeout(timer)
  }, [pathname])

  return null
}
