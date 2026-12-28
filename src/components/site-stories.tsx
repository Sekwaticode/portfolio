"use client";

import { useState } from "react";
import { StoryViewer, type Story } from "@/components/ui/story-viewer";

interface Site {
  id: string;
  name: string;
  description: string;
  href: string;
  /** Square-ish mark for the circle. */
  icon: string;
  /** Full logo for the "visit" story. */
  logo: string;
  background: string;
  screens: number;
  /** Gives the circle a glow, for a standout project. */
  featured?: boolean;
  /** The icon is already a full circle, so it needs no padding or background. */
  roundIcon?: boolean;
}

// Images live in public/stories/<id>: icon, logo, and 1.webp, 2.webp, ...
const SITES: Site[] = [
  {
    id: "jabula-crane-hire",
    name: "Jabula Crane Hire",
    description: "Mobile cranes, forklifts and telehandlers for hire.",
    href: "https://jabulacranes-hire.co.za/",
    icon: "icon.svg",
    logo: "logo.svg",
    background: "#17191C",
    screens: 2,
  },
  {
    id: "virtual-boardroom",
    name: "The Virtual Boardroom SA",
    description: "Where strategy meets success.",
    href: "https://virtualboardroomsa.netlify.app/",
    icon: "icon.png",
    logo: "logo.png",
    background: "#000000",
    screens: 2,
  },
  {
    id: "coverpro",
    name: "CoverPro",
    description: "Hire trusted pros. Pay when it's done right.",
    href: "https://sekwaticode.co.za/",
    icon: "icon.png",
    logo: "logo.png",
    background: "#17131F",
    screens: 2,
    featured: true,
    roundIcon: true,
  },
  {
    id: "triagedesk",
    name: "TriageDesk",
    description: "IT support for small businesses, with AI triage a technician approves.",
    href: "https://ithelpdeskapp.netlify.app/login",
    icon: "icon.svg",
    logo: "logo.svg",
    background: "#121212",
    screens: 2,
    featured: true,
  },
  {
    id: "sekwaticode",
    name: "Sekwaticode",
    description: "Websites and software built to grow.",
    href: "https://sekwaticode.com/",
    icon: "icon.svg",
    logo: "logo.svg",
    background: "#111111",
    screens: 2,
  },
  {
    id: "surface-company",
    name: "Surface Company",
    description: "Epoxy, PU and polished concrete flooring in South Africa.",
    href: "https://surfacecompany.co.za/",
    icon: "icon.svg",
    logo: "logo.svg",
    background: "#111111",
    screens: 2,
  },
];

const storiesFor = (site: Site): Story[] => [
  ...Array.from({ length: site.screens }, (_, i): Story => ({
    id: `${site.id}-${i + 1}`,
    type: "image",
    src: `/stories/${site.id}/${i + 1}.webp`,
  })),
  {
    id: `${site.id}-visit`,
    type: "link",
    src: `/stories/${site.id}/${site.logo}`,
    duration: 8000,
    link: {
      href: site.href,
      title: site.name,
      description: site.description,
      background: site.background,
    },
  },
];

const ROW = SITES.map((site) => ({ site, stories: storiesFor(site) }));

/** Instagram-style row: finishing one site's stories opens the next site's. */
export function SiteStories() {
  const [active, setActive] = useState(-1);

  return (
    <ul className="mx-auto flex max-w-72 list-none flex-wrap items-start justify-center gap-x-3 gap-y-8 py-2 sm:max-w-none sm:gap-x-8">
      {ROW.map(({ site, stories }, i) => (
        <li key={site.id} className="shrink-0">
          <StoryViewer
            stories={stories}
            username={site.name}
            avatar={`/stories/${site.id}/${site.icon}`}
            avatarBackground={site.roundIcon ? undefined : site.background}
            featured={site.featured}
            open={active === i}
            // Ignore late calls from a viewer that is already closing.
            onOpenChange={(open) => setActive((now) => (open ? i : now === i ? -1 : now))}
            onFinish={() => setActive((now) => (now !== i ? now : i + 1 < ROW.length ? i + 1 : -1))}
          />
        </li>
      ))}
    </ul>
  );
}
