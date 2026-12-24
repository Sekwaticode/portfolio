import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

const NAME = "Lebogang Sekwati";
const ROLE = "Designer & Developer";
const SECTIONS = [
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Work", id: "work" },
  { label: "FAQ", id: "faq" },
  { label: "Contact", id: "contact" },
];

/** `onHome` keeps links on the page and leaves the menu hidden for the intro to reveal. */
export function SiteNav({ onHome = false }: { onHome?: boolean }) {
  const brand = (
    <>
      <span className="site-nav-short">LS</span>
      <span className="site-nav-long">
        {NAME} <span className="text-muted-foreground">/ {ROLE}</span>
      </span>
    </>
  );

  return (
    <nav className={cn("site-nav", !onHome && "site-nav-shown")} aria-label="Main">
      <div className="site-nav-inner">
        {onHome ? (
          <a href="#" className="label" aria-label={`${NAME}, back to top`}>
            {brand}
          </a>
        ) : (
          <Link href="/" className="label" aria-label={`${NAME}, home`}>
            {brand}
          </Link>
        )}
        <div className="site-nav-links">
          {SECTIONS.map(({ label, id }) =>
            onHome ? (
              <a key={id} href={`#${id}`} className="label">
                {label}
              </a>
            ) : (
              <Link key={id} href={`/#${id}`} className="label">
                {label}
              </Link>
            )
          )}
          {/* Phones have no room for a sixth link; the home page links to it too. */}
          <Link href="/certificate" className="label site-nav-long">
            Certificate
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
