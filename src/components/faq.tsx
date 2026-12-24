"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FAQS = [
  {
    question: "Do you work with teams outside your timezone?",
    answer: [
      "Every day, and it's never been a problem.",
      "We keep a few overlapping hours for live calls, and everything else runs async through a shared board.",
      "You always know what's happening, wherever you are.",
    ],
  },
  {
    question: "What happens after the project ships?",
    answer: [
      "We don't disappear the moment it's live.",
      "You get thirty days of support to catch anything that slipped through, no questions asked.",
      "After that, we're one message away whenever you need us.",
    ],
  },
  {
    question: "Who actually owns the work?",
    answer: [
      "You do, all of it.",
      "Once the project is paid for, the code, the designs and the accounts are handed over to you.",
    ],
  },
];

/** Starts one chat bubble as a typing dot that expands into its message. */
function animateMessage(message: HTMLElement) {
  const row = message.parentElement;
  const typingIndicator = message.querySelector(".typing-indicator");
  const messageCopy = message.querySelectorAll(".faq-content > *");
  if (!row) return;

  // Rounded up so the last word never wraps because of a fraction of a pixel.
  const expandedWidth = Math.ceil(message.getBoundingClientRect().width);
  gsap.set(message, { width: expandedWidth });
  const expandedHeight = message.offsetHeight;
  // Reserves the open height so the page does not grow. GSAP adds no unit here.
  gsap.set(row, { minHeight: `${expandedHeight}px` });

  gsap.set(message, { width: 64, height: 64, borderRadius: "50%", padding: 0, scale: 0 });
  gsap.set(typingIndicator, { display: "flex" });
  gsap.set(messageCopy, { opacity: 0 });

  let collapseWhenDone = false;

  const enterTimeline = gsap.timeline({ paused: true });
  enterTimeline.to(message, { scale: 1, duration: 0.3, ease: "power2.out" });

  const expandTimeline = gsap.timeline({
    paused: true,
    onReverseComplete: () => {
      if (collapseWhenDone) {
        collapseWhenDone = false;
        enterTimeline.reverse();
      }
    },
  });
  expandTimeline
    .to(typingIndicator, { opacity: 0, duration: 0.2 })
    .to(message, {
      width: expandedWidth,
      paddingLeft: "2rem",
      paddingRight: "2rem",
      borderRadius: "2rem",
      duration: 0.4,
      ease: "power3.inOut",
    })
    .to(
      message,
      {
        height: expandedHeight,
        paddingTop: "1.5rem",
        paddingBottom: "1.5rem",
        duration: 0.4,
        ease: "power3.inOut",
      },
      "-=0.2"
    )
    .to(messageCopy, { opacity: 1, duration: 0.3, stagger: 0.05 }, "-=0.25");

  // Already scrolled past, for example after a resize: show it without replaying.
  if (row.getBoundingClientRect().top < window.innerHeight * 0.75) {
    enterTimeline.progress(1);
    expandTimeline.progress(1);
  }

  // Measured on the row, because the bubble changes size. Capped just before the
  // end of the page, so the last messages still open on tall screens.
  const startAt = (viewportFraction: number) => () =>
    Math.min(
      row.getBoundingClientRect().top + window.scrollY - window.innerHeight * viewportFraction,
      ScrollTrigger.maxScroll(window) - 2
    );

  ScrollTrigger.create({
    trigger: row,
    start: startAt(0.85),
    onEnter: () => {
      collapseWhenDone = false;
      enterTimeline.play();
    },
    onLeaveBack: () => {
      if (expandTimeline.progress() > 0) collapseWhenDone = true;
      else enterTimeline.reverse();
    },
  });
  ScrollTrigger.create({
    trigger: row,
    start: startAt(0.75),
    onEnter: () => expandTimeline.play(),
    onLeaveBack: () => expandTimeline.reverse(),
  });
}

/** Questions and answers that type themselves out as a chat while scrolling. */
export function Faq() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let media: gsap.MatchMedia | undefined;
    let builtWidth = 0;
    let timer: number | undefined;
    let cancelled = false;

    const build = () => {
      media?.revert();
      builtWidth = section.offsetWidth;
      media = gsap.matchMedia(section);
      // With reduced motion the messages simply stay open.
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>(".faq-message").forEach(animateMessage);
      });
    };

    // Bubble sizes depend on the width; trigger positions on everything above.
    const observer = new ResizeObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (builtWidth !== section.offsetWidth) build();
        ScrollTrigger.refresh();
      }, 150);
    });

    document.fonts.ready.then(() => {
      if (cancelled) return;
      build();
      observer.observe(document.body);
    });

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      observer.disconnect();
      media?.revert();
    };
  }, []);

  return (
    <section id="faq" ref={sectionRef} className="section" aria-labelledby="faq-heading">
      <div className="section-header">
        <h2 id="faq-heading" className="section-title">
          Let&apos;s Chat
        </h2>
        <p className="section-note">What people usually ask before we start.</p>
      </div>

      <div className="faq-container">
        {FAQS.map(({ question, answer }) => (
          <div key={question} className="faq-item">
            <div className="faq-row faq-question-slot">
              <div className="faq-question faq-message">
                <TypingIndicator />
                <div className="faq-content">
                  <h3>{question}</h3>
                </div>
              </div>
            </div>
            <div className="faq-row faq-answer-slot">
              <div className="faq-answer faq-message">
                <TypingIndicator />
                <div className="faq-content">
                  {answer.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function TypingIndicator() {
  return (
    <div className="typing-indicator" aria-hidden="true">
      <span />
      <span />
      <span />
    </div>
  );
}
