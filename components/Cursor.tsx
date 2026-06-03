"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Dot + ring custom cursor. The dot tracks instantly (mix-blend-difference so
 * it stays visible on any background); the ring lags with a spring. Over any
 * [data-cursor] element the ring grows, and if that element supplies a label
 * (data-cursor="View project") an accent bubble with the label appears.
 * Disabled on touch devices and under reduced-motion.
 *
 * Centering is done with (animated) negative margins rather than a transform,
 * so it never fights framer-motion's transform-driven x/y/scale.
 */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 250, damping: 28, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 250, damping: 28, mass: 0.5 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const over = (e: MouseEvent) => {
      const t = (e.target as HTMLElement | null)?.closest?.(
        "[data-cursor]",
      ) as HTMLElement | null;
      if (t) {
        setHovering(true);
        const value = t.dataset.cursor;
        setLabel(value && value.length > 0 ? value : null);
      }
    };
    const out = (e: MouseEvent) => {
      const t = (e.target as HTMLElement | null)?.closest?.("[data-cursor]");
      if (t) {
        setHovering(false);
        setLabel(null);
      }
    };

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", over);
    document.addEventListener("mouseout", out);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", over);
      document.removeEventListener("mouseout", out);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, [x, y]);

  if (!enabled) return null;

  const hasLabel = !!label;

  return (
    <>
      {/* dot — expands into a solid filled circle on hover */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9999] -ml-1 -mt-1 h-2 w-2 rounded-full bg-white mix-blend-difference"
        style={{ x, y }}
        animate={{ scale: hasLabel ? 0 : hovering ? 4.5 : 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
      />

      {/* idle ring — fades out on hover so only the filled circle remains */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9999] -ml-[17px] -mt-[17px] h-[34px] w-[34px] rounded-full border border-white mix-blend-difference"
        style={{ x: ringX, y: ringY }}
        animate={{ opacity: hovering || hasLabel ? 0 : 1 }}
        transition={{ type: "spring", stiffness: 250, damping: 25 }}
      />

      {/* label bubble — glassmorphism pill */}
      <AnimatePresence>
        {hasLabel && (
          <motion.div
            key="cursor-label"
            aria-hidden
            className="pointer-events-none fixed left-0 top-0 z-[9999]"
            style={{ x: ringX, y: ringY }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
          >
            <div className="-translate-x-1/2 -translate-y-1/2 flex items-center gap-2 whitespace-nowrap rounded-full border border-white/20 bg-black/65 px-5 py-[10px] text-[11px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">
              {label} <span aria-hidden>→</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
