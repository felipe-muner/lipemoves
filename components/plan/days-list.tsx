"use client"

import { addDays, format, parseISO, startOfWeek } from "date-fns"
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"
import type { PlanDay } from "@/lib/plan/schema"
import { taskItems } from "./day-view"

export function DaysList({
  days,
  today,
  done,
  onSelect,
}: {
  days: PlanDay[]
  today: string
  done: Set<string>
  onSelect: (date: string) => void
}) {
  const weeks = new Map<string, PlanDay[]>()
  for (const day of days) {
    const monday = format(
      startOfWeek(parseISO(day.date), { weekStartsOn: 1 }),
      "yyyy-MM-dd",
    )
    weeks.set(monday, [...(weeks.get(monday) ?? []), day])
  }

  return (
    <div className="space-y-8">
      {[...weeks].map(([monday, weekDays]) => (
        <section key={monday}>
          <h2 className="mb-2 text-sm font-medium text-muted-foreground">
            {format(parseISO(monday), "MMM d")} –{" "}
            {format(addDays(parseISO(monday), 6), "MMM d")}
          </h2>
          <ul className="divide-y overflow-hidden rounded-xl border bg-card">
            {weekDays.map((day) => {
              const tasks = taskItems(day)
              const count = tasks.filter((t) => done.has(t.id)).length
              const complete = tasks.length > 0 && count === tasks.length
              return (
                <li key={day.date}>
                  <button
                    type="button"
                    onClick={() => onSelect(day.date)}
                    className={cn(
                      "flex w-full items-center gap-4 px-4 py-3 text-left outline-none hover:bg-muted focus-visible:bg-muted sm:px-5",
                      day.date === today && "bg-emerald-600/5",
                    )}
                  >
                    <span className="w-16 shrink-0 text-sm tabular-nums">
                      <span className="block font-medium">
                        {format(parseISO(day.date), "EEE")}
                      </span>
                      <span className="text-muted-foreground">
                        {format(parseISO(day.date), "MMM d")}
                      </span>
                    </span>
                    <span
                      className={cn(
                        "min-w-0 flex-1 text-sm text-pretty",
                        day.off && "text-muted-foreground",
                      )}
                    >
                      {day.title}
                    </span>
                    {complete ? (
                      <Check
                        className="size-5 shrink-0 text-emerald-600 dark:text-emerald-400"
                        aria-label="All done"
                      />
                    ) : (
                      <span className="shrink-0 text-sm tabular-nums text-muted-foreground">
                        {count}/{tasks.length}
                      </span>
                    )}
                  </button>
                </li>
              )
            })}
          </ul>
        </section>
      ))}
    </div>
  )
}
