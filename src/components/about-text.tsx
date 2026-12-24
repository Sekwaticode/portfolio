"use client";

import { useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { cn } from "@/lib/utils";

interface AboutTextProps {
  tag: string;
  /** Always lit; also the section's heading. */
  lead: string;
  /** Lights up word by word while the section is pinned. */
  text: string;
  closing: string;
}

export function AboutText({ tag, lead, text, closing }: AboutTextProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [litWords, setLitWords] = useState(0);
  const words = text.split(" ");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.3", "end end"],
  });
  // Finishes a little early, so the full text can be read before it scrolls away.
  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    setLitWords(Math.ceil((progress / 0.85) * words.length));
  });

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative h-[250svh] motion-reduce:h-auto"
      aria-labelledby="about-heading"
    >
      <div className="section sticky top-0 flex min-h-svh flex-col items-center justify-center gap-8 text-center">
        <span className="label rounded-full border border-foreground/30 px-4 py-2">{tag}</span>
        <div className="about-text">
          <h2 id="about-heading" className="inline">
            {lead}
          </h2>{" "}
          <p className="inline">
            {words.map((word, i) => (
              <span
                key={i}
                className={cn(
                  "transition-opacity duration-500 motion-reduce:opacity-100",
                  i < litWords ? "opacity-100" : "opacity-20"
                )}
              >
                {word}{" "}
              </span>
            ))}
          </p>
          <p className="text-foreground dark:text-accent">{closing}</p>
        </div>
      </div>
    </section>
  );
}
