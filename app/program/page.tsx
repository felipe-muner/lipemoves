import type { Metadata } from "next"
import { BodyMap } from "@/components/program/body-map"
import { PageShell } from "@/components/home/page-shell"

export const metadata: Metadata = {
  title: "Free mobility programs: pick the area you want to move better | Lipe Moves",
  description:
    "Free 4-week programs by Felipe Muner. Tap the body area you want to work on (hips, shoulders and more) and go straight to its program.",
}

export default function ProgramsPage() {
  return (
    <PageShell>
      <main id="main">
        <section className="l-panel m-surface-3 pg-head">
          <div className="pg-copy">
            <h1 className="m-text-2 pg-title" data-8b-motion="stretch">
              Where do you want
              <br />
              to move better?
            </h1>
            <p className="m-text-5 pg-lead">Tap a body area to see its program. They are free, 4 weeks each.</p>
          </div>
        </section>
        <section className="l-panel m-surface-4 pg-head" aria-label="Body map">
          <div className="pg-map">
            <BodyMap />
          </div>
        </section>
      </main>
    </PageShell>
  )
}
