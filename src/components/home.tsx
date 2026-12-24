"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { SplitText } from "gsap/SplitText";
import { AboutLetter } from "@/components/about-letter";
import ContributionSkyline, { type ContributionDay } from "@/components/ui/contribution-skyline";
import { MarqueeLogoScroller, type Logo } from "@/components/ui/marquee-logo-scroller";
import { StoryViewer, type Story } from "@/components/ui/story-viewer";

gsap.registerPlugin(CustomEase, SplitText);
CustomEase.create("hop", "0.85, 0, 0.15, 1");

const NAME = "Lebogang Sekwati";
const NAV_ITEMS = ["Runway", "Lookbook", "Campaigns", "Biography"];
const OVERLAY_WORDS = ["Structure", "Designed Identity", "Welcome"];
// Three portraits fill five frames; the front-facing one is the center hero.
const IMAGES = [
  "/portrait_1.jpg",
  "/portrait_2.jpg",
  "/portrait_3.jpg",
  "/portrait_1.jpg",
  "/portrait_2.jpg",
];
const HERO_IMAGE_INDEX = 2;
const STORIES: Story[] = [
  { id: "portrait-3", type: "image", src: "/portrait_3.jpg" },
  { id: "portrait-1", type: "image", src: "/portrait_1.jpg" },
  { id: "portrait-2", type: "image", src: "/portrait_2.jpg" },
];

// Pale tints of each brand color, so the logo stays readable on hover.
const tint = (color: string) => ({
  from: `color-mix(in srgb, ${color} 8%, white)`,
  via: `color-mix(in srgb, ${color} 20%, white)`,
  to: `color-mix(in srgb, ${color} 40%, white)`,
});
const TECH_STACK: Logo[] = [
  { alt: "HTML", src: "/logos/html.svg", gradient: tint("#E34F26") },
  { alt: "CSS", src: "/logos/css.svg", gradient: tint("#1572B6") },
  { alt: "JavaScript", src: "/logos/javascript.svg", gradient: tint("#F7DF1E") },
  { alt: "React", src: "/logos/react.svg", gradient: tint("#61DAFB") },
  { alt: "TypeScript", src: "/logos/typescript.svg", gradient: tint("#3178C6") },
  { alt: "Node.js", src: "/logos/nodejs.svg", gradient: tint("#5FA04E") },
  { alt: "Supabase", src: "/logos/supabase.svg", gradient: tint("#3ECF8E") },
  { alt: "REST APIs", src: "/logos/rest-api.svg", gradient: tint("#0F766E") },
  { alt: "GraphQL APIs", src: "/logos/graphql.svg", gradient: tint("#E10098") },
  { alt: "Express", src: "/logos/express.svg", gradient: tint("#737373") },
  { alt: "Jasmine", src: "/logos/jasmine.svg", gradient: tint("#8A4182") },
  { alt: "Figma", src: "/logos/figma.svg", gradient: tint("#A259FF") },
  { alt: "PostgreSQL", src: "/logos/postgresql.svg", gradient: tint("#4169E1") },
  { alt: "Next.js", src: "/logos/nextjs.svg", gradient: tint("#737373") },
  { alt: "Claude", src: "/logos/claude.svg", gradient: tint("#D97757") },
  { alt: "ChatGPT", src: "/logos/chatgpt.svg", gradient: tint("#10A37F") },
];

interface HomeProps {
  githubUsername: string;
  contributions: ContributionDay[] | null;
}

export function Home({ githubUsername, contributions }: HomeProps) {
  const root = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLHeadingElement>(null);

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
        );
    }, root);

    // Reverts tweens and the SplitText markup (also handles React Strict Mode re-runs)
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root}>
      <nav>
        <div className="nav-logo">
          <a href="#">{NAME}</a>
        </div>
        <div className="nav-items">
          {NAV_ITEMS.map((item) => (
            <a key={item} href={item === "Biography" ? "#about" : "#"}>
              {item}
            </a>
          ))}
        </div>
      </nav>

      <section className="hero">
        <div className="hero-overlay">
          <div className="counter">
            <h1 ref={counterRef}>0</h1>
          </div>

          <div className="overlay-text-container">
            <div className="overlay-text">
              {OVERLAY_WORDS.map((word) => (
                <p key={word}>{word}</p>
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
        className="rounded-none border-x-0"
      />

      <AboutLetter>
        <h2 id="about-heading">Hello, I&apos;m Lebogang.</h2>
        <p>
          I build for the web, from the first sketch in Figma to the database behind the
          finished page.
        </p>
        <p>
          On the front end I work with React, Next.js and TypeScript. Behind it, I use Node.js
          and Express, with PostgreSQL and Supabase for data, and REST and GraphQL APIs to
          connect it all.
        </p>
        <p>I test my work with Jasmine, and I use Claude and ChatGPT along the way.</p>
        <p>Thanks for opening my letter.</p>
        <p>Lebogang Sekwati</p>
      </AboutLetter>

      <section className="px-4 py-16 sm:px-8" aria-labelledby="github-heading">
        <div className="mx-auto w-full max-w-[980px]">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
            <h2 id="github-heading" className="text-3xl font-semibold tracking-tighter md:text-4xl">
              GitHub activity
            </h2>
            <a href={`https://github.com/${githubUsername}`} target="_blank" rel="noreferrer">
              @{githubUsername}
            </a>
          </div>
          {contributions ? (
            <ContributionSkyline data={contributions} />
          ) : (
            <p>My activity can&apos;t be loaded right now. You can see it on my GitHub profile.</p>
          )}
        </div>
      </section>

      <section className="stories" aria-labelledby="stories-heading">
        <h2 id="stories-heading" className="text-sm font-semibold">
          Recent stories
        </h2>
        <StoryViewer stories={STORIES} username={NAME} avatar="/portrait_3.jpg" />
      </section>
    </div>
  );
}
