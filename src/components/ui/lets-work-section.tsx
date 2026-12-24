"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface LetsWorkTogetherProps {
  email: string;
  /** Where the final button goes, such as a WhatsApp chat or a booking page. */
  bookingHref: string;
  bookingLabel: string;
  className?: string;
}

const EASE = "ease-[cubic-bezier(0.16,1,0.3,1)]";

/** A closing call to action that turns into contact options when clicked. */
export function LetsWorkTogether({
  email,
  bookingHref,
  bookingLabel,
  className,
}: LetsWorkTogetherProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isButtonHovered, setIsButtonHovered] = useState(false);
  const bookingRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!isClicked) return;
    const timer = window.setTimeout(() => setShowSuccess(true), 500);
    return () => window.clearTimeout(timer);
  }, [isClicked]);

  // The clicked button is gone, so hand keyboard focus to what replaced it.
  useEffect(() => {
    if (showSuccess) bookingRef.current?.focus({ preventScroll: true });
  }, [showSuccess]);

  const isActive = isHovered && !isClicked;
  const appear = (delay: number, offset = 10) => ({
    transform: showSuccess ? "translateY(0)" : `translateY(${offset}px)`,
    opacity: showSuccess ? 1 : 0,
    transitionDelay: `${delay}ms`,
  });
  const buttonColor = { color: isButtonHovered ? "var(--accent-foreground)" : "var(--foreground)" };
  const buttonLine = (
    <span
      className="h-px w-6 bg-foreground/40 transition-all duration-500 sm:w-12"
      style={{
        transform: isButtonHovered ? "scaleX(0)" : "scaleX(1)",
        opacity: isButtonHovered ? 0 : 0.5,
      }}
    />
  );
  const headingLine = (side: "left" | "right") => (
    <div
      className={cn(
        "absolute top-1/2 -translate-y-1/2",
        side === "left" ? "-left-8 sm:-left-16" : "-right-8 sm:-right-16"
      )}
    >
      <div
        className="h-px w-8 bg-foreground/40 transition-all duration-500 sm:w-12"
        style={{
          transform: isClicked
            ? `scaleX(0) translateX(${side === "left" ? -20 : 20}px)`
            : isHovered
              ? "scaleX(1.5)"
              : "scaleX(1)",
          opacity: isClicked ? 0 : isHovered ? 1 : 0.5,
        }}
      />
    </div>
  );

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className={cn(
        "flex min-h-svh items-center justify-center overflow-hidden px-6 py-24 motion-reduce:[&_*]:transition-none",
        className
      )}
    >
      <div className="relative flex flex-col items-center gap-12">
        {/* Shown after the click */}
        <div
          inert={!showSuccess}
          className={cn(
            "absolute inset-0 z-10 flex flex-col items-center justify-center gap-8 transition-all duration-700",
            EASE
          )}
          style={{
            opacity: showSuccess ? 1 : 0,
            transform: showSuccess ? "translateY(0) scale(1)" : "translateY(20px) scale(0.95)",
          }}
        >
          <div className="flex flex-col items-center gap-2">
            <span
              className="label text-muted-foreground transition-all duration-500"
              style={appear(100)}
            >
              Perfect
            </span>
            <h3
              className="section-title transition-all duration-500"
              style={appear(200)}
            >
              Let&apos;s talk
            </h3>
          </div>

          <a
            ref={bookingRef}
            href={bookingHref}
            target="_blank"
            rel="noreferrer"
            onMouseEnter={() => setIsButtonHovered(true)}
            onMouseLeave={() => setIsButtonHovered(false)}
            className="flex items-center gap-4 rounded-full transition-all duration-500"
            style={{
              transform: showSuccess
                ? `translateY(0) scale(${isButtonHovered ? 1.02 : 1})`
                : "translateY(15px) scale(1)",
              opacity: showSuccess ? 1 : 0,
              transitionDelay: "150ms",
            }}
          >
            {buttonLine}
            <span
              className="flex items-center gap-3 rounded-full border px-6 py-3 transition-all duration-500 sm:px-8 sm:py-4"
              style={{
                borderColor: isButtonHovered ? "var(--accent)" : "var(--border)",
                backgroundColor: isButtonHovered ? "var(--accent)" : "transparent",
                              }}
            >
              <MessageCircle
                aria-hidden="true"
                className="size-4 transition-all duration-500 sm:size-5"
                strokeWidth={1.5}
                style={buttonColor}
              />
              <span
                className="text-sm font-medium tracking-wide whitespace-nowrap transition-all duration-500 sm:text-base"
                style={buttonColor}
              >
                {bookingLabel}
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 transition-all duration-500 sm:size-5"
                strokeWidth={1.5}
                style={{
                  ...buttonColor,
                  transform: isButtonHovered
                    ? "translate(3px, -3px) scale(1.1)"
                    : "translate(0, 0) scale(1)",
                }}
              />
            </span>
            {buttonLine}
          </a>

          <a
            href={`mailto:${email}`}
            className="label text-muted-foreground"
            style={appear(450)}
          >
            or email {email}
          </a>
        </div>

        {/* Shown before the click */}
        <div
          className="flex items-center gap-3 transition-all duration-500"
          style={{
            opacity: isClicked ? 0 : 1,
            transform: isClicked ? "translateY(-20px)" : "translateY(0)",
          }}
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--blue)] opacity-75 motion-reduce:animate-none" />
            <span className="relative inline-flex size-2 rounded-full bg-[var(--blue)]" />
          </span>
          <span className="label text-muted-foreground">
            Available for projects
          </span>
        </div>

        <div
          inert={isClicked}
          className="relative"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="flex flex-col items-center gap-6">
            <h2
              id="contact-heading"
              className={cn(
                "relative text-center text-5xl leading-none font-medium tracking-[-0.04em] text-foreground transition-all duration-700 sm:text-6xl md:text-7xl lg:text-8xl",
                EASE
              )}
              style={{
                opacity: isClicked ? 0 : 1,
                transform: isClicked ? "translateY(-40px) scale(0.95)" : "translateY(0) scale(1)",
              }}
            >
              <span className="block overflow-hidden">
                <span
                  className={cn("block transition-transform duration-700", EASE)}
                  style={{ transform: isActive ? "translateY(-8%)" : "translateY(0)" }}
                >
                  Let&apos;s work
                </span>
              </span>{" "}
              <span className="block overflow-hidden pb-[0.15em]">
                <span
                  className={cn(
                    "block text-muted-foreground/60 transition-transform delay-75 duration-700",
                    EASE
                  )}
                  style={{ transform: isActive ? "translateY(-8%)" : "translateY(0)" }}
                >
                  together
                </span>
              </span>
            </h2>

            <div className="mt-4 flex size-16 items-center justify-center sm:size-20">
              <div className="relative flex size-full items-center justify-center">
                <div
                  className="pointer-events-none absolute inset-0 rounded-full border transition-all ease-out"
                  style={{
                    borderColor: isClicked || isHovered ? "var(--accent)" : "var(--border)",
                    backgroundColor: isActive ? "var(--accent)" : "transparent",
                    transform: isClicked ? "scale(3)" : isHovered ? "scale(1.1)" : "scale(1)",
                    opacity: isClicked ? 0 : 1,
                    transitionDuration: isClicked ? "700ms" : "500ms",
                  }}
                />
                <ArrowUpRight
                  aria-hidden="true"
                  className={cn("relative size-6 transition-all sm:size-7", EASE)}
                  style={{
                    transform: isClicked
                      ? "translate(100px, -100px) scale(0.5)"
                      : isHovered
                        ? "translate(2px, -2px)"
                        : "translate(0, 0)",
                    opacity: isClicked ? 0 : 1,
                    color: isActive ? "var(--accent-foreground)" : "var(--foreground)",
                    transitionDuration: isClicked ? "600ms" : "500ms",
                  }}
                />
              </div>
            </div>
          </div>

          {headingLine("left")}
          {headingLine("right")}

          {/* Covers the heading and the arrow, so all of it is one real button. */}
          <button
            type="button"
            aria-label="Let's work together: show contact options"
            onClick={() => setIsClicked(true)}
            onFocus={() => setIsHovered(true)}
            onBlur={() => setIsHovered(false)}
            className="absolute inset-0 cursor-pointer rounded-3xl"
          />
        </div>

        <div
          inert={isClicked}
          className="mt-8 flex flex-col items-center gap-4 text-center transition-all delay-100 duration-500"
          style={{
            opacity: isClicked ? 0 : 1,
            transform: isClicked ? "translateY(20px)" : "translateY(0)",
          }}
        >
          <p className="section-note">
            Have a project in mind? I&apos;d love to hear about it. Let&apos;s create something
            exceptional together.
          </p>
          <a
            href={`mailto:${email}`}
            className="label text-muted-foreground"
          >
            {email}
          </a>
        </div>
      </div>
    </section>
  );
}
