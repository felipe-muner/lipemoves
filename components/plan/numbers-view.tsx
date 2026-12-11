"use client"

import * as React from "react"
import { format, parseISO } from "date-fns"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Textarea } from "@/components/ui/textarea"
import { savePlanCheckin } from "@/lib/actions/plan"
import type { PlanContent } from "@/lib/plan/schema"
import { ProgressBar } from "./progress-bar"
import { RichText } from "./rich-text"

export interface Checkin {
  weekOf: string
  followers: number
  emailList: number
  revenueUsd: number
  note: string | null
}

const number = new Intl.NumberFormat("en-US")
const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
})

export function NumbersView({
  plan,
  checkins,
  subscribers,
  today,
  weekOf,
}: {
  plan: PlanContent
  /** Newest first. */
  checkins: Checkin[]
  subscribers: number
  today: string
  /** Monday of the current week. */
  weekOf: string
}) {
  const [pending, startTransition] = React.useTransition()
  const total = checkins.reduce((sum, c) => sum + c.revenueUsd, 0)
  const lastFourWeeks = checkins
    .slice(0, 4)
    .reduce((sum, c) => sum + c.revenueUsd, 0)
  const followers = checkins[0]?.followers ?? 0
  const thisWeek = checkins.find((c) => c.weekOf === weekOf)
  const target =
    plan.targets.find((t) => t.end >= today) ?? plan.targets.at(-1)
  const gate = plan.gates.find((g) => g.date >= today)

  function save(formData: FormData) {
    startTransition(async () => {
      const result = await savePlanCheckin(formData)
      if (result.ok) toast.success("This week's numbers are saved")
      else toast.error(result.error ?? "The numbers weren't saved. Try again.")
    })
  }

  return (
    <div className="space-y-8">
      <section>
        <p className="text-sm text-muted-foreground">{plan.goal.label}</p>
        <p className="mt-1 text-4xl font-semibold tracking-tight tabular-nums">
          {usd.format(total)}
          <span className="ml-2 text-lg font-normal text-muted-foreground">
            of {usd.format(plan.goal.amountUsd)}
          </span>
        </p>
        <ProgressBar
          value={total}
          max={plan.goal.amountUsd}
          label="Sales towards the goal"
          className="mt-3 h-3"
        />
      </section>

      {target ? (
        <section className="rounded-xl border bg-card p-4 sm:p-5">
          <h2 className="text-lg font-semibold">
            {target.label}: {target.theme}
          </h2>
          <p className="text-sm text-muted-foreground">
            Targets for {format(parseISO(target.end), "MMMM d, yyyy")}
          </p>
          <div className="mt-4 grid gap-5 sm:grid-cols-3">
            <Target
              label="Followers"
              value={followers}
              max={target.followers}
              show={number.format}
            />
            <Target
              label="Email list"
              value={subscribers}
              max={target.emailList}
              show={number.format}
            />
            <Target
              label="Sales, last 4 weeks"
              value={lastFourWeeks}
              max={target.monthlyUsd}
              show={usd.format}
            />
          </div>
          {gate ? (
            <p className="mt-5 max-w-prose border-t pt-4 text-sm text-muted-foreground">
              <RichText text={gate.text} />
            </p>
          ) : null}
        </section>
      ) : null}

      <section className="rounded-xl border bg-card p-4 sm:p-5">
        <h2 className="text-lg font-semibold">
          Week of {format(parseISO(weekOf), "MMMM d")}
        </h2>
        <p className="text-sm text-muted-foreground">
          Fill this in every Sunday. Your email list ({number.format(subscribers)}
          ) is counted for you.
        </p>
        <form key={weekOf} action={save} className="mt-4 space-y-4">
          <input type="hidden" name="weekOf" value={weekOf} />
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="plan-followers">
                Followers, all platforms together
              </Label>
              <Input
                id="plan-followers"
                name="followers"
                type="number"
                inputMode="numeric"
                min={0}
                required
                defaultValue={thisWeek?.followers ?? (followers || undefined)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="plan-revenue">Sales this week, in USD</Label>
              <Input
                id="plan-revenue"
                name="revenueUsd"
                type="number"
                inputMode="numeric"
                min={0}
                required
                defaultValue={thisWeek?.revenueUsd ?? 0}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="plan-note">What worked this week?</Label>
            <Textarea
              id="plan-note"
              name="note"
              rows={3}
              maxLength={1000}
              defaultValue={thisWeek?.note ?? ""}
            />
          </div>
          <Button type="submit" disabled={pending}>
            {pending ? "Saving…" : "Save this week"}
          </Button>
        </form>
      </section>

      {checkins.length > 0 ? (
        <section>
          <h2 className="mb-2 text-lg font-semibold">Past weeks</h2>
          <div className="overflow-x-auto rounded-xl border bg-card">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Week of</TableHead>
                  <TableHead className="text-right">Followers</TableHead>
                  <TableHead className="text-right">Email list</TableHead>
                  <TableHead className="text-right">Sales</TableHead>
                  <TableHead className="min-w-56">What worked</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody className="tabular-nums">
                {checkins.map((c) => (
                  <TableRow key={c.weekOf}>
                    <TableCell>{format(parseISO(c.weekOf), "MMM d")}</TableCell>
                    <TableCell className="text-right">
                      {number.format(c.followers)}
                    </TableCell>
                    <TableCell className="text-right">
                      {number.format(c.emailList)}
                    </TableCell>
                    <TableCell className="text-right">
                      {usd.format(c.revenueUsd)}
                    </TableCell>
                    <TableCell className="whitespace-normal text-muted-foreground">
                      {c.note}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </section>
      ) : null}
    </div>
  )
}

function Target({
  label,
  value,
  max,
  show,
}: {
  label: string
  value: number
  max: number
  show: (n: number) => string
}) {
  return (
    <div>
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-0.5 text-xl font-semibold tabular-nums">
        {show(value)}
        <span className="ml-1.5 text-sm font-normal text-muted-foreground">
          of {show(max)}
        </span>
      </p>
      <ProgressBar value={value} max={max} label={label} className="mt-2" />
    </div>
  )
}
