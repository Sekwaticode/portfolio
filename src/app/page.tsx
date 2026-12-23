"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { SplitText } from "gsap/SplitText";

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

export default function Home() {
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
            <a key={item} href="#">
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
    </div>
  );
}
