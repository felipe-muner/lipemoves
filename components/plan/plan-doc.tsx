"use client"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"
import type { PlanBlock, PlanContent } from "@/lib/plan/schema"
import { CheckBox } from "./check-box"
import type { ToggleItem } from "./day-view"
import { PlanUpload } from "./plan-upload"
import { RichText } from "./rich-text"

export function PlanDoc({
  plan,
  done,
  onToggle,
}: {
  plan: PlanContent
  done: Set<string>
  onToggle: ToggleItem
}) {
  return (
    <div className="space-y-10">
      <nav aria-label="Sections" className="flex flex-wrap gap-2">
        {plan.sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="rounded-full border px-3 py-1.5 text-sm hover:bg-muted"
          >
            {s.title}
          </a>
        ))}
      </nav>

      {plan.sections.map((s) => (
        <section key={s.id} id={s.id} className="scroll-mt-20 space-y-4">
          <h2 className="text-xl font-semibold tracking-tight text-balance">
            {s.title}
          </h2>
          {s.blocks.map((block, i) => (
            <Block key={i} block={block} done={done} onToggle={onToggle} />
          ))}
        </section>
      ))}

      <section className="space-y-3 border-t pt-6">
        <p className="max-w-prose text-sm text-muted-foreground">
          To change the plan, upload a new version of the plan file. Ticked
          tasks and weekly numbers are kept.
        </p>
        <PlanUpload replace />
      </section>
    </div>
  )
}

function Block({
  block,
  done,
  onToggle,
}: {
  block: PlanBlock
  done: Set<string>
  onToggle: ToggleItem
}) {
  switch (block.type) {
    case "heading":
      return <h3 className="pt-2 font-semibold">{block.text}</h3>
    case "text":
      return (
        <p className="max-w-prose leading-relaxed text-muted-foreground">
          <RichText text={block.text} />
        </p>
      )
    case "list": {
      const List = block.ordered ? "ol" : "ul"
      return (
        <List
          className={cn(
            "max-w-prose space-y-1.5 pl-5 leading-relaxed text-muted-foreground",
            block.ordered ? "list-decimal" : "list-disc",
          )}
        >
          {block.items.map((item) => (
            <li key={item}>
              <RichText text={item} />
            </li>
          ))}
        </List>
      )
    }
    case "checks":
      return (
        <ul className="divide-y rounded-xl border bg-card">
          {block.items.map((item) => {
            const checked = done.has(item.id)
            return (
              <li key={item.id} className="flex gap-4 px-4 py-3 sm:px-5">
                <CheckBox
                  checked={checked}
                  onChange={(value) => onToggle(item.id, value)}
                  label={item.text}
                />
                <span
                  className={cn(
                    "min-w-0 flex-1 text-sm leading-6",
                    checked && "text-muted-foreground line-through",
                  )}
                >
                  <RichText text={item.text} />
                </span>
              </li>
            )
          })}
        </ul>
      )
    case "table":
      return (
        <div className="overflow-x-auto rounded-xl border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                {block.head.map((cell) => (
                  <TableHead key={cell}>{cell}</TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody className="tabular-nums">
              {block.rows.map((row, i) => (
                <TableRow
                  key={i}
                  className={cn(
                    block.total &&
                      i === block.rows.length - 1 &&
                      "border-t-2 font-semibold",
                  )}
                >
                  {row.map((cell, j) => (
                    <TableCell
                      key={j}
                      className={cn(
                        "align-top whitespace-normal",
                        j === 0 ? "min-w-32" : "min-w-24",
                      )}
                    >
                      <RichText text={cell} />
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )
  }
}
