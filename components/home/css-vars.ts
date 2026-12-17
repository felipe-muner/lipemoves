import type { CSSProperties } from "react"

/** Custom properties for a style attribute, typed. */
export function cssVars(vars: Record<`--${string}`, string | number>) {
  return vars as CSSProperties
}
