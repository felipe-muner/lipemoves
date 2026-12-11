"use client"

import * as React from "react"
import { Upload } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { savePlan } from "@/lib/actions/plan"

// Next.js rejects server-action bodies over 1 MB.
const MAX_BYTES = 900_000

export function PlanUpload({ replace = false }: { replace?: boolean }) {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [pending, startTransition] = React.useTransition()

  function onFile(file: File | undefined) {
    if (!file) return
    if (file.size > MAX_BYTES) {
      toast.error("This file is too big. A plan file is under 900 KB.")
      return
    }
    startTransition(async () => {
      const result = await savePlan(await file.text())
      if (result.ok) toast.success("Plan saved")
      else toast.error(result.error ?? "The plan wasn't saved. Try again.")
      if (inputRef.current) inputRef.current.value = ""
    })
  }

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept="application/json,.json"
        aria-label="Plan file"
        className="sr-only"
        onChange={(e) => onFile(e.target.files?.[0])}
      />
      <Button
        type="button"
        variant={replace ? "outline" : "default"}
        disabled={pending}
        onClick={() => inputRef.current?.click()}
      >
        <Upload />
        {pending
          ? "Saving…"
          : replace
            ? "Upload a new version"
            : "Choose plan file"}
      </Button>
    </div>
  )
}
