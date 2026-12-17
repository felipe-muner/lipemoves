import { displayFont } from "./font"
import { HomeMotion } from "./home-motion"
import { HomeNav } from "./nav"
import { HomeFooter } from "./footer"
import "./kurvo.css"
import "./home.css"

/**
 * The home page's bar, footer, colours and type around any other page, so the
 * programs and the challenge belong to the same site.
 */
export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div id="lm" className={`lm lm-page m-text ${displayFont.variable}`}>
      <HomeNav />
      {children}
      <HomeFooter />
      <HomeMotion rootId="lm" />
    </div>
  )
}
