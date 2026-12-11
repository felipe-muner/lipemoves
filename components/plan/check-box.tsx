"use client"

import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

/** Checkbox with a 44 px tap area around a smaller visible box. */
export function CheckBox({
  checked,
  onChange,
  label,
}: {
  checked: boolean
  onChange: (checked: boolean) => void
  label: string
}) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className="group -m-2.5 flex size-11 shrink-0 items-center justify-center rounded-lg outline-none"
    >
      <span
        className={cn(
          "flex size-6 items-center justify-center rounded-md border-2 transition-colors group-focus-visible:ring-[3px] group-focus-visible:ring-ring/50",
          checked
            ? "border-emerald-600 bg-emerald-600 text-white dark:border-emerald-500 dark:bg-emerald-500 dark:text-black"
            : "border-muted-foreground/50 group-hover:border-foreground",
        )}
      >
        {checked ? <Check className="size-4" strokeWidth={3} /> : null}
      </span>
    </button>
  )
}
