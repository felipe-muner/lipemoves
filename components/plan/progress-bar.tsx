import { cn } from "@/lib/utils"

export function ProgressBar({
  value,
  max,
  label,
  className,
}: {
  value: number
  max: number
  label: string
  className?: string
}) {
  const percent = max > 0 ? Math.min(100, (value / max) * 100) : 0
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={Math.min(value, max)}
      className={cn("h-2 overflow-hidden rounded-full bg-muted", className)}
    >
      <div
        className="h-full rounded-full bg-emerald-600 transition-[width] dark:bg-emerald-500"
        // Keep a first small step visible next to a very large goal.
        style={{ width: value > 0 ? `max(6px, ${percent}%)` : 0 }}
      />
    </div>
  )
}
