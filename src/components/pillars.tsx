"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PILLARS = [
  { title: "Interactive Web Experiences", image: "/portrait_1.jpg" },
  { title: "Thoughtful Design Language", image: "/portrait_3.jpg" },
  { title: "Visual Design Systems", image: "/portrait_2.jpg" },
];

// How far through the pinned scroll the cards split apart, then turn over.
const SPLIT_AT = 0.35;
const FLIP_AT = 0.7;

/** Three joined pictures that split into cards and flip while the section is pinned. */
export function Pillars() {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const media = gsap.matchMedia(rootRef);

    // Smaller screens and reduced motion get the plain cards from the stylesheet.
    media.add("(min-width: 1000px) and (prefers-reduced-motion: no-preference)", () => {
      const cards = gsap.utils.toArray<HTMLElement>(".pillar");

      const splitTimeline = gsap
        .timeline({ paused: true, defaults: { duration: 0.5, ease: "power3.out" } })
        .to(".pillars-cards", { gap: "20px" }, 0)
        .to(cards, { borderRadius: "20px 20px 20px 20px" }, 0);

      const flipTimeline = gsap
        .timeline({ paused: true, defaults: { duration: 0.75, ease: "power3.inOut" } })
        .to(cards, { rotationY: 180, stagger: 0.1 }, 0)
        .to([cards[0], cards[2]], { y: 30, rotationZ: (i) => [-15, 15][i] }, 0);

      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: ".pillars",
            start: "top top",
            end: () => `+=${window.innerHeight * 4}`,
            scrub: 1,
            pin: true,
            invalidateOnRefresh: true,
            // Measured first, because pinning moves everything below it.
            refreshPriority: 1,
            onUpdate: ({ progress }) => {
              splitTimeline.reversed(progress < SPLIT_AT).paused(false);
              flipTimeline.reversed(progress < FLIP_AT).paused(false);
            },
          },
        })
        .fromTo(".pillars-cards", { "--pillars-size": 75 }, { "--pillars-size": 60, duration: 0.25 }, 0)
        .fromTo(".pillars h2", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.15 }, 0.1)
        // Pads the timeline to 1, so positions above are fractions of the scroll.
        .set({}, {}, 1);

      // Leaving mid-flip must not leave a card half turned.
      return () => {
        splitTimeline.kill();
        flipTimeline.kill();
        gsap.set([".pillars-cards", ...cards], { clearProps: "all" });
      };
    });

    return () => media.revert();
  }, []);

  return (
    // The wrapper keeps React's own element in place while GSAP pins the section.
    <div ref={rootRef} id="services">
      <section className="pillars" aria-labelledby="pillars-heading">
        <h2 id="pillars-heading" className="section-title">Three pillars with one purpose</h2>
        <div className="pillars-cards">
          {PILLARS.map(({ title, image }, i) => (
            <div key={title} className="pillar">
              <div className="pillar-front">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={image} alt="" />
              </div>
              <div className="pillar-back">
                <span className="label" aria-hidden="true">
                  0{i + 1}
                </span>
                <h3>{title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
