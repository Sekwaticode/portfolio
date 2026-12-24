"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { AboutText } from "@/components/about-text";
import { Faq } from "@/components/faq";
import { Pillars } from "@/components/pillars";
import ContributionSkyline, { type ContributionDay } from "@/components/ui/contribution-skyline";
import { LetsWorkTogether } from "@/components/ui/lets-work-section";
import { MarqueeLogoScroller, type Logo } from "@/components/ui/marquee-logo-scroller";
import { SiteStories } from "@/components/site-stories";
import { ThemeToggle } from "@/components/theme-toggle";

gsap.registerPlugin(CustomEase, ScrollTrigger, SplitText);
CustomEase.create("hop", "0.85, 0, 0.15, 1");

const NAME = "Lebogang Sekwati";
const ROLE = "Designer & Developer";
const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];
const OVERLAY_WORDS = ["Designer", "Developer", "Welcome"];
// Contribution colors from quiet to busy, for each theme.
const ACTIVITY_COLORS = {
  light: ["#b5cfdd", "#679cbc", "#336b8e", "#0c324a"],
  dark: ["#2b5d7b", "#4a83a6", "#9cc0d4", "#fef1d5"],
};
// Three portraits fill five frames; the front-facing one is the center hero.
const IMAGES = [
  "/portrait_1.jpg",
  "/portrait_2.jpg",
  "/portrait_3.jpg",
  "/portrait_1.jpg",
  "/portrait_2.jpg",
];
const HERO_IMAGE_INDEX = 2;

// The public contact details from sekwaticode.com.
const EMAIL = "info@sekwaticode.com";
const WHATSAPP_URL = `https://wa.me/27696731098?text=${encodeURIComponent(
  "Hi Lebogang, I'd like to book a call about a project."
)}`;

// Soft tints of each brand color, so the logo and name stay readable on hover.
const tint = (color: string) => ({
  from: `color-mix(in srgb, ${color} 12%, var(--surface))`,
  via: `color-mix(in srgb, ${color} 22%, var(--surface))`,
  to: `color-mix(in srgb, ${color} 38%, var(--surface))`,
});
// Lifts logos that are too dark for the dark theme.
const INVERT = "dark:invert";
const BRIGHTEN = "dark:brightness-[1.7]";
const TECH_STACK: Logo[] = [
  { alt: "HTML", src: "/logos/html.svg", gradient: tint("#E34F26") },
  { alt: "CSS", src: "/logos/css.svg", gradient: tint("#1572B6") },
  { alt: "JavaScript", src: "/logos/javascript.svg", gradient: tint("#F7DF1E") },
  { alt: "React", src: "/logos/react.svg", gradient: tint("#61DAFB") },
  { alt: "TypeScript", src: "/logos/typescript.svg", gradient: tint("#3178C6") },
  { alt: "Node.js", src: "/logos/nodejs.svg", gradient: tint("#5FA04E") },
  { alt: "Supabase", src: "/logos/supabase.svg", gradient: tint("#3ECF8E") },
  { alt: "REST APIs", src: "/logos/rest-api.svg", gradient: tint("#0F766E"), imageClassName: BRIGHTEN },
  { alt: "GraphQL APIs", src: "/logos/graphql.svg", gradient: tint("#E10098") },
  { alt: "Express", src: "/logos/express.svg", gradient: tint("#737373"), imageClassName: INVERT },
  { alt: "Jasmine", src: "/logos/jasmine.svg", gradient: tint("#8A4182"), imageClassName: BRIGHTEN },
  { alt: "Figma", src: "/logos/figma.svg", gradient: tint("#A259FF") },
  { alt: "PostgreSQL", src: "/logos/postgresql.svg", gradient: tint("#4169E1"), imageClassName: BRIGHTEN },
  { alt: "Next.js", src: "/logos/nextjs.svg", gradient: tint("#737373"), imageClassName: INVERT },
  { alt: "Claude", src: "/logos/claude.svg", gradient: tint("#D97757") },
  { alt: "ChatGPT", src: "/logos/chatgpt.svg", gradient: tint("#10A37F"), imageClassName: INVERT },
];

interface HomeProps {
  githubUsername: string;
  contributions: ContributionDay[] | null;
}

export function Home({ githubUsername, contributions }: HomeProps) {
  const root = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const counter = { value: 0 };

      SplitText.create(".hero-header h1", {
        type: "words",
        mask: "words",
        wordsClass: "word",
      });

      const counterTl = gsap.timeline({ delay: 0.5 });
      const overlayTextTl = gsap.timeline({ delay: 0.75 });
      const revealTl = gsap.timeline({ delay: 0.5 });

      counterTl.to(counter, {
        value: 100,
        duration: 5,
        ease: "power2.out",
        onUpdate: () => {
          if (counterRef.current) {
            counterRef.current.textContent = String(Math.floor(counter.value));
          }
        },
      });

      overlayTextTl
        .to(".overlay-text", { y: "0", duration: 0.75, ease: "hop" })
        .to(".overlay-text", { y: "-2rem", duration: 0.75, ease: "hop", delay: 0.75 })
        .to(".overlay-text", { y: "-4rem", duration: 0.75, ease: "hop", delay: 0.75 })
        .to(".overlay-text", { y: "-6rem", duration: 0.75, ease: "hop", delay: 1 });

      revealTl
        .to(".img", { y: 0, opacity: 1, stagger: 0.05, duration: 1, ease: "hop" })
        .to(".hero-images", { gap: "0.75vw", duration: 1, delay: 0.5, ease: "hop" })
        .to(".img", { scale: 1, duration: 1, ease: "hop" }, "<")
        .to(".img:not(.hero-img)", {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
          duration: 1,
          stagger: 0.1,
          ease: "hop",
        })
        .to(".hero-img", { scale: 2, duration: 1, ease: "hop" })
        .to(".hero-overlay", {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
          duration: 1,
          ease: "hop",
        })
        .to(
          ".hero-header h1 .word",
          { y: "0", duration: 0.75, stagger: 0.1, ease: "power3.out" },
          "-=0.5"
        )
        .to(".site-nav", { autoAlpha: 1, duration: 0.5, ease: "power2.out" }, "<");

      // Anyone who scrolls on, or reloads further down, gets the menu straight away.
      ScrollTrigger.create({
        start: () => window.innerHeight * 0.5,
        onEnter: () => gsap.set(".site-nav", { autoAlpha: 1 }),
      });
    }, root);

    // Reverts tweens and the SplitText markup (also handles React Strict Mode re-runs)
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root}>
      <nav className="site-nav" aria-label="Main">
        <div className="site-nav-inner">
          <a href="#" className="label" aria-label={`${NAME}, back to top`}>
            <span className="site-nav-short">LS</span>
            <span className="site-nav-long">
              {NAME} <span className="text-muted-foreground">/ {ROLE}</span>
            </span>
          </a>
          <div className="site-nav-links">
            {NAV_ITEMS.map(({ label, href }) => (
              <a key={href} href={href} className="label">
                {label}
              </a>
            ))}
            <ThemeToggle />
          </div>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-overlay">
          <p ref={counterRef} className="counter" aria-hidden="true">
            0
          </p>

          <div className="overlay-text-container">
            <div className="overlay-text">
              {OVERLAY_WORDS.map((word) => (
                <p key={word} className="label">
                  {word}
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="hero-images">
          {IMAGES.map((src, i) => (
            <div key={i} className={i === HERO_IMAGE_INDEX ? "img hero-img" : "img"}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" />
            </div>
          ))}
        </div>

        <div className="hero-header">
          <h1>{NAME}</h1>
        </div>
      </section>

      <MarqueeLogoScroller
        title="Tech stack"
        description="The languages, frameworks and tools I work with."
        logos={TECH_STACK}
      />

      <AboutText
        tag="About me"
        lead="Hello, I'm Lebogang."
        text="I design and build for the web, from the first sketch in Figma to the database behind the finished page, with React, Next.js, TypeScript and Node.js."
        closing="From first idea to finished site."
      />

      <section className="section" aria-labelledby="github-heading">
        <div className="section-header">
          <h2 id="github-heading" className="section-title">
            GitHub activity
          </h2>
          <a
            href={`https://github.com/${githubUsername}`}
            target="_blank"
            rel="noreferrer"
            className="label"
          >
            @{githubUsername}
          </a>
        </div>
        {contributions ? (
          <ContributionSkyline data={contributions} palette={ACTIVITY_COLORS} />
        ) : (
          <p>My activity can&apos;t be loaded right now. You can see it on my GitHub profile.</p>
        )}
      </section>

      <Pillars />

      <section id="work" className="section" aria-labelledby="work-heading">
        <div className="section-header flex-col items-center text-center">
          <h2 id="work-heading" className="section-title">
            Recent work
          </h2>
          <p className="section-note">Websites I&apos;ve built. Tap one to see its story.</p>
        </div>
        <SiteStories />
      </section>

      <Faq />

      <LetsWorkTogether
        email={EMAIL}
        bookingHref={WHATSAPP_URL}
        bookingLabel="Book a call on WhatsApp"
      />
    </div>
  );
}
