"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { onPreloaderDone } from "@/lib/preloader";
import { cn } from "@/lib/utils";

type RevealTextProps = {
  /** Plain text. For multi-line headlines pass `lines` instead. */
  text?: string;
  /** Explicit lines — each rises as one masked block. */
  lines?: string[];
  as?: ElementType;
  className?: string;
  lineClassName?: string;
  /** "words" splits `text` on spaces; "lines" uses `lines` (or whole `text`). */
  splitBy?: "words" | "lines";
  /** Play on initial load (after the preloader) or when scrolled into view. */
  trigger?: "load" | "scroll";
  stagger?: number;
  delay?: number;
  duration?: number;
  start?: string;
  children?: ReactNode;
};

export default function RevealText({
  text,
  lines,
  as,
  className,
  lineClassName,
  splitBy = "words",
  trigger = "scroll",
  stagger = 0.08,
  delay = 0,
  duration = 1,
  start = "top 85%",
}: RevealTextProps) {
  const ref = useRef<HTMLElement>(null);
  const Tag = (as ?? "div") as ElementType;

  // Build the pieces to animate (kept in normal DOM flow for SEO/a11y).
  const pieces: string[] =
    splitBy === "lines"
      ? (lines ?? (text ? [text] : []))
      : (text ?? "").split(" ");

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const targets = Array.from(
        root.querySelectorAll<HTMLElement>(".reveal-line"),
      );
      if (!targets.length) return;

      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (reduce) {
        gsap.set(targets, { yPercent: 0, opacity: 1 });
        return;
      }

      gsap.set(targets, { yPercent: 110 });

      const play = () =>
        gsap.to(targets, {
          yPercent: 0,
          duration,
          ease: "power4.out",
          stagger,
          delay,
        });

      if (trigger === "load") {
        return onPreloaderDone(play);
      }

      const st = ScrollTrigger.create({
        trigger: ref.current,
        start,
        once: true,
        onEnter: play,
      });
      return () => st.kill();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={cn(className)}>
      {pieces.map((piece, i) => (
        <span
          key={i}
          className={cn(
            "reveal-mask",
            splitBy === "words" ? "inline-block align-top" : "block",
          )}
          style={{ paddingBottom: "0.12em", marginBottom: "-0.12em" }}
        >
          <span
            className={cn(
              "reveal-line",
              splitBy === "words" ? "inline-block" : "block",
              lineClassName,
            )}
          >
            {piece}
          </span>
          {splitBy === "words" && i < pieces.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}
