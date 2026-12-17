import type { Metadata, Viewport } from "next"
import { auth } from "@/lib/auth"
import { LenisScroll } from "@/components/landing/LenisScroll"
import { displayFont } from "@/components/home/font"
import { HomeFooter } from "@/components/home/footer"
import { HomeMotion } from "@/components/home/home-motion"
import { HomeNav } from "@/components/home/nav"
import {
  Coach,
  Guides,
  Hero,
  HowItWorks,
  Join,
  LatestVideos,
  Programs,
  Questions,
  Squats,
  WaysToStart,
} from "@/components/home/sections"
import "@/components/home/kurvo.css"
import "@/components/home/home.css"

export const metadata: Metadata = {
  title: "Lipe Moves | Free mobility classes and programs",
  description:
    "Free follow-along mobility with Felipe Muner: a 7-day challenge, 4-week programs for hips and shoulders, and 100 squats a day for 100 days. About 10 minutes, no equipment.",
  alternates: { canonical: "https://lipemoves.com" },
}

export const viewport: Viewport = { themeColor: "#1f2423" }

export default async function HomePage() {
  const session = await auth()
  const user = session?.user
    ? { name: session.user.name, image: session.user.image, isStaff: Boolean(session.user.role) }
    : null

  return (
    <div id="lm" className={`lm m-text ${displayFont.variable}`}>
      <LenisScroll />
      <HomeNav home user={user} />
      <main id="main">
        <Hero />
        <Programs />
        <HowItWorks />
        <Squats />
        <LatestVideos />
        <Coach />
        <Guides />
        <WaysToStart />
        <Questions />
        <Join />
      </main>
      <HomeFooter />
      <HomeMotion rootId="lm" />
    </div>
  )
}
