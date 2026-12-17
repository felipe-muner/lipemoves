import Link from "next/link"
import { UserDropdown } from "@/components/user-dropdown"

export type HomeUser = { name?: string | null; image?: string | null; isStaff: boolean } | null

const LINKS = [
  { label: "Programs", href: "#programs" },
  { label: "100 squats", href: "#squats" },
  { label: "Videos", href: "#videos" },
  { label: "Coaching", href: "#start" },
]

/**
 * Without `home` the links go back to the home page's sections and the account
 * menu is left out, so pages that are built ahead of time stay that way.
 */
export function HomeNav({ home = false, user = null }: { home?: boolean; user?: HomeUser }) {
  const to = (hash: string) => (home ? hash : `/${hash}`)
  return (
    <header id="lm-nav">
      <a className="nav-logo m-notch" href={home ? "#main" : "/"} aria-label={home ? "Lipe Moves, back to top" : "Lipe Moves, home page"}>
        <span className="nav-dot" aria-hidden="true" />
        <span className="nav-word">Lipe Moves</span>
      </a>
      <nav className="nav-links" aria-label="Main">
        {LINKS.map((link) => (
          <a key={link.href} className="m-text-4" href={to(link.href)}>
            {link.label}
          </a>
        ))}
      </nav>
      <div className="nav-side">
        {user ? (
          <div className="nav-user">
            <UserDropdown name={user.name} image={user.image} variant="dark" showDashboard={user.isStaff} />
          </div>
        ) : home ? (
          <Link className="nav-login m-text-4" href="/login">
            Log in
          </Link>
        ) : null}
        <a className="m-btn nav-cta" href={home ? "#join" : "/challenge"}>
          <span className="m-btn__label">Join free</span>
        </a>
        <button className="m-icon-btn nav-menu" type="button" aria-label="Open menu" popoverTarget="lm-menu">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 8h16M4 16h16" />
          </svg>
        </button>
      </div>
      <div id="lm-menu" className="menu" popover="auto">
        <div className="menu__top">
          <span className="menu__brand">Lipe Moves</span>
          <button
            className="m-icon-btn menu__close"
            type="button"
            aria-label="Close menu"
            popoverTarget="lm-menu"
            popoverTargetAction="hide"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        <nav className="menu__links" aria-label="Menu">
          {LINKS.map((link) => (
            <a key={link.href} className="m-text-2" href={to(link.href)}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="menu__foot">
          <a className="m-btn m-cta" href={home ? "#join" : "/challenge"}>
            <span className="m-btn__label">Join the free challenge</span>
          </a>
          {user || !home ? null : (
            <Link className="m-link" href="/login">
              <span className="m-link__label">Log in</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
