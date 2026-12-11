"use client"

import { format, parseISO } from "date-fns"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { PlanDay, PlanDayItem } from "@/lib/plan/schema"
import { CheckBox } from "./check-box"
import { ProgressBar } from "./progress-bar"
import { RichText } from "./rich-text"

export type ToggleItem = (id: string, done: boolean) => void

export function taskItems(day: PlanDay): PlanDayItem[] {
  return day.items.filter((item) => !item.rest)
}

export function DayView({
  days,
  day,
  today,
  done,
  onToggle,
  onSelect,
}: {
  days: PlanDay[]
  day: PlanDay
  today: string
  done: Set<string>
  onToggle: ToggleItem
  onSelect: (date: string) => void
}) {
  const index = days.findIndex((d) => d.date === day.date)
  const previous = days[index - 1]
  const next = days[index + 1]
  const tasks = taskItems(day)
  const doneCount = tasks.filter((t) => done.has(t.id)).length
  const firstDay = days[0]

  const unfinished = days
    .filter((d) => d.date < today)
    .flatMap((d) =>
      taskItems(d)
        .filter((t) => !done.has(t.id))
        .map((t) => ({ ...t, date: d.date })),
    )

  const when =
    day.date === today
      ? "Today"
      : today < firstDay.date && day.date === firstDay.date
        ? "You start here"
        : null

  return (
    <div className="space-y-6">
      <header className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-sm text-muted-foreground">
              Day {index + 1} of {days.length}
              {when ? (
                <span className="ml-2 rounded-full bg-emerald-600/10 px-2 py-0.5 font-medium text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300">
                  {when}
                </span>
              ) : null}
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
              {format(parseISO(day.date), "EEEE, MMMM d")}
            </h2>
            <p className="mt-1 text-base text-pretty">{day.title}</p>
          </div>
          <div className="flex shrink-0 gap-1">
            <Button
              variant="outline"
              size="icon-lg"
              aria-label="Previous day"
              disabled={!previous}
              onClick={() => previous && onSelect(previous.date)}
            >
              <ChevronLeft />
            </Button>
            <Button
              variant="outline"
              size="icon-lg"
              aria-label="Next day"
              disabled={!next}
              onClick={() => next && onSelect(next.date)}
            >
              <ChevronRight />
            </Button>
          </div>
        </div>

        {day.outcome ? (
          <p className="max-w-prose text-sm text-muted-foreground">
            <span className="font-medium text-foreground">Aim: </span>
            <RichText text={day.outcome} />
          </p>
        ) : null}

        {tasks.length > 0 ? (
          <div className="flex items-center gap-3">
            <ProgressBar
              value={doneCount}
              max={tasks.length}
              label="Tasks done"
              className="flex-1"
            />
            <span className="text-sm tabular-nums text-muted-foreground">
              {doneCount} of {tasks.length} done
            </span>
          </div>
        ) : null}
      </header>

      <ol className="divide-y rounded-xl border bg-card">
        {day.items.map((item) => (
          <DayItem
            key={item.id}
            item={item}
            checked={done.has(item.id)}
            onToggle={onToggle}
          />
        ))}
      </ol>

      {day.date === today && unfinished.length > 0 ? (
        <details className="rounded-xl border bg-card">
          <summary className="px-4 py-3 text-sm font-medium sm:px-5">
            Unfinished from earlier days ({unfinished.length})
          </summary>
          <ul className="divide-y border-t">
            {unfinished.map((item) => (
              <li
                key={item.id}
                className="flex items-center gap-4 px-4 py-3 sm:px-5"
              >
                <CheckBox
                  checked={false}
                  onChange={(value) => onToggle(item.id, value)}
                  label={item.label}
                />
                <span className="min-w-0 flex-1 text-sm">{item.label}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onSelect(item.date)}
                >
                  {format(parseISO(item.date), "MMM d")}
                </Button>
              </li>
            ))}
          </ul>
        </details>
      ) : null}
    </div>
  )
}

function DayItem({
  item,
  checked,
  onToggle,
}: {
  item: PlanDayItem
  checked: boolean
  onToggle: ToggleItem
}) {
  if (item.rest) {
    return (
      <li className="flex gap-4 px-4 py-3 text-sm text-muted-foreground sm:px-5">
        <span className="w-6 shrink-0" aria-hidden />
        <div className="min-w-0">
          {item.time ? (
            <span className="mr-2 tabular-nums">{item.time}</span>
          ) : null}
          {item.label}
          {item.text ? (
            <p className="mt-1 max-w-prose">
              <RichText text={item.text} />
            </p>
          ) : null}
        </div>
      </li>
    )
  }

  return (
    <li className="flex gap-4 px-4 py-4 sm:px-5">
      <CheckBox
        checked={checked}
        onChange={(value) => onToggle(item.id, value)}
        label={item.label}
      />
      <div className={cn("min-w-0 flex-1", checked && "opacity-55")}>
        {item.time ? (
          <p className="text-sm tabular-nums text-muted-foreground">
            {item.time}
          </p>
        ) : null}
        <p className={cn("font-medium", checked && "line-through")}>
          {item.label}
        </p>
        {item.text ? (
          <p className="mt-1 max-w-prose text-sm text-muted-foreground">
            <RichText text={item.text} />
          </p>
        ) : null}
        {item.steps?.length ? (
          <ul className="mt-2 max-w-prose list-disc space-y-1 pl-4 text-sm text-muted-foreground">
            {item.steps.map((step) => (
              <li key={step}>
                <RichText text={step} />
              </li>
            ))}
          </ul>
        ) : null}
        {item.videos?.map((video) => (
          <div
            key={video.name}
            className="mt-3 max-w-prose rounded-lg bg-muted px-4 py-3 text-sm"
          >
            <p className="text-muted-foreground">{video.name}</p>
            <p className="mt-0.5 text-base font-semibold text-balance">
              “{video.hook}”
            </p>
            <dl className="mt-2 space-y-1 text-muted-foreground">
              {video.show ? <Line term="Show" text={video.show} /> : null}
              {video.say ? <Line term="Say" text={video.say} /> : null}
              {video.caption ? (
                <Line term="Caption" text={video.caption} />
              ) : null}
            </dl>
          </div>
        ))}
      </div>
    </li>
  )
}

function Line({ term, text }: { term: string; text: string }) {
  return (
    <div>
      <dt className="inline font-medium text-foreground">{term}: </dt>
      <dd className="inline">
        <RichText text={text} />
      </dd>
    </div>
  )
}
