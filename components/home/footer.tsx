import Link from "next/link"
import { cssVars } from "./css-vars"

export function HomeFooter() {
  return (
    <footer id="lm-footer">
      <p className="ft-word m-text-2" style={cssVars({ "--len": 8.1 })} data-8b-motion="stretch" aria-hidden="true">
        Lipe Moves
      </p>
      <div className="ft-row m-text-4">
        <span>
          © {new Date().getFullYear()} Lipe Moves · Design:{" "}
          <a href="https://8b.com/" target="_blank" rel="noopener noreferrer">
            8B
          </a>
        </span>
        <nav aria-label="Footer">
          <Link href="/challenge">Challenge</Link>
          <Link href="/program">Programs</Link>
          <Link href="/timer">Timer</Link>
          <Link href="/#faq">FAQ</Link>
        </nav>
        <span>Train for life, not the mirror</span>
      </div>
    </footer>
  )
}
