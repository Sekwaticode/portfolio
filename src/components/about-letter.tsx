"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * A letter that unfolds on scroll. The text is real HTML; the 3D version is
 * layered on top, and is skipped for reduced motion or when WebGL is missing.
 */
export function AboutLetter({ children }: { children: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);
  const letterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const letter = letterRef.current;
    if (!section || !letter) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cancelled = false;
    let unmount: (() => void) | undefined;
    let timer: number | undefined;
    let builtSize = "";

    const build = async () => {
      unmount?.();
      unmount = undefined;
      builtSize = `${section.offsetWidth}x${section.offsetHeight}`;
      if (motion.matches) return;
      try {
        const [{ mountLetter }] = await Promise.all([
          import("@/lib/letter-unfold"),
          document.fonts.ready,
        ]);
        if (cancelled || unmount || motion.matches) return;
        builtSize = `${section.offsetWidth}x${section.offsetHeight}`;
        unmount = mountLetter(section, letter);
      } catch (error) {
        console.warn("Letter animation unavailable, showing the plain letter.", error);
      }
    };

    // The 3D copy is drawn for one size, so redraw it when the layout changes.
    const observer = new ResizeObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (builtSize !== `${section.offsetWidth}x${section.offsetHeight}`) build();
      }, 150);
    });

    build();
    observer.observe(section);
    motion.addEventListener("change", build);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      observer.disconnect();
      motion.removeEventListener("change", build);
      unmount?.();
    };
  }, []);

  return (
    <section id="about" ref={sectionRef} className="about" aria-labelledby="about-heading">
      <div ref={letterRef} className="about-letter">
        {children}
      </div>
    </section>
  );
}
