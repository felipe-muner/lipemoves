"use client"

import * as React from "react"
import { format, parseISO, startOfWeek } from "date-fns"
import { toast } from "sonner"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { setPlanItemDone } from "@/lib/actions/plan"
import type { PlanContent } from "@/lib/plan/schema"
import { DayView } from "./day-view"
import { DaysList } from "./days-list"
import { NumbersView, type Checkin } from "./numbers-view"
import { PlanDoc } from "./plan-doc"

/** Re-render when the tab comes back, so "today" is right after midnight. */
function subscribeToDate(onChange: () => void) {
  document.addEventListener("visibilitychange", onChange)
  const timer = setInterval(onChange, 60_000)
  return () => {
    document.removeEventListener("visibilitychange", onChange)
    clearInterval(timer)
  }
}

export function PlanView({
  plan,
  checks,
  checkins,
  subscribers,
  serverToday,
}: {
  plan: PlanContent
  checks: string[]
  checkins: Checkin[]
  subscribers: number
  serverToday: string
}) {
  const today = React.useSyncExternalStore(
    subscribeToDate,
    () => format(new Date(), "yyyy-MM-dd"),
    () => serverToday,
  )
  const [tab, setTab] = React.useState("day")
  // null = follow today, including when the date changes.
  const [selected, setSelected] = React.useState<string | null>(null)
  const [, startTransition] = React.useTransition()
  const [done, setDone] = React.useOptimistic(
    new Set(checks),
    (current: Set<string>, change: { id: string; done: boolean }) => {
      const next = new Set(current)
      if (change.done) next.add(change.id)
      else next.delete(change.id)
      return next
    },
  )

  const { days } = plan
  const day =
    days.find((d) => d.date === (selected ?? today)) ??
    (today < days[0].date ? days[0] : days[days.length - 1])

  function toggle(id: string, value: boolean) {
    startTransition(async () => {
      setDone({ id, done: value })
      const result = await setPlanItemDone(id, value).catch(() => ({
        ok: false,
      }))
      if (!result.ok) toast.error("That tick wasn't saved. Try again.")
    })
  }

  function openDay(date: string) {
    setSelected(date === today ? null : date)
    setTab("day")
    window.scrollTo({ top: 0 })
  }

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-sm font-medium text-muted-foreground">{plan.title}</h1>
      <Tabs value={tab} onValueChange={setTab} className="mt-3 gap-6">
        <TabsList className="h-11! w-full">
          <TabsTrigger value="day">Today</TabsTrigger>
          <TabsTrigger value="days">All days</TabsTrigger>
          <TabsTrigger value="numbers">Numbers</TabsTrigger>
          <TabsTrigger value="plan">The plan</TabsTrigger>
        </TabsList>

        <TabsContent value="day">
          <DayView
            days={days}
            day={day}
            today={today}
            done={done}
            onToggle={toggle}
            onSelect={openDay}
          />
        </TabsContent>
        <TabsContent value="days">
          <DaysList days={days} today={today} done={done} onSelect={openDay} />
        </TabsContent>
        <TabsContent value="numbers">
          <NumbersView
            plan={plan}
            checkins={checkins}
            subscribers={subscribers}
            today={today}
            weekOf={format(
              startOfWeek(parseISO(today), { weekStartsOn: 1 }),
              "yyyy-MM-dd",
            )}
          />
        </TabsContent>
        <TabsContent value="plan">
          <PlanDoc plan={plan} done={done} onToggle={toggle} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
