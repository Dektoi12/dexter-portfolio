"use client";

import { useRef, type ElementType } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/**
 * The classic "scrolling text highlight": each word fades from dim to full as
 * the block scrolls through the viewport (scrubbed by scroll position).
 */
export default function ScrollHighlightText({
  text,
  as,
  className,
  id,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  id?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const Tag = (as ?? "p") as ElementType;
  const words = text.split(" ");

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const targets = Array.from(
        root.querySelectorAll<HTMLElement>(".hl-word"),
      );
      if (!targets.length) return;

      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      if (reduce) {
        gsap.set(targets, { opacity: 1 });
        return;
      }

      gsap.set(targets, { opacity: 0.18 });
      gsap.to(targets, {
        opacity: 1,
        ease: "none",
        stagger: 0.5,
        scrollTrigger: {
          trigger: root,
          start: "top 80%",
          end: "bottom 55%",
          scrub: true,
        },
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} id={id} className={cn(className)}>
      {words.map((w, i) => (
        <span key={i} className="hl-word">
          {w}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}
