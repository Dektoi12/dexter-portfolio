"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { onPreloaderDone } from "@/lib/preloader";
import { cn } from "@/lib/utils";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const RADIUS = 130; // px around the cursor that letters react within
const STRENGTH_X = 0.45;
const STRENGTH_Y = 0.3; // gentler vertically so caps stay inside the line

const FAR = -99999;

/** A single letter that springs toward the cursor (magnetic), like the buttons. */
function Letter({
  char,
  pointerX,
  pointerY,
  measureSignal,
}: {
  char: string;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  measureSignal: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const center = useRef({ x: FAR, y: FAR });

  // Measure the letter's resting center (re-run when the parent signals).
  useEffect(() => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    center.current = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }, [measureSignal]);

  const tx = useTransform([pointerX, pointerY], ([px, py]: number[]) => {
    const dx = px - center.current.x;
    const dy = py - center.current.y;
    const d = Math.hypot(dx, dy);
    if (d >= RADIUS) return 0;
    return dx * STRENGTH_X * (1 - d / RADIUS);
  });
  const ty = useTransform([pointerX, pointerY], ([px, py]: number[]) => {
    const dx = px - center.current.x;
    const dy = py - center.current.y;
    const d = Math.hypot(dx, dy);
    if (d >= RADIUS) return 0;
    return dy * STRENGTH_Y * (1 - d / RADIUS);
  });
  const sx = useSpring(tx, { stiffness: 180, damping: 14, mass: 0.25 });
  const sy = useSpring(ty, { stiffness: 180, damping: 14, mass: 0.25 });

  return (
    <motion.span ref={ref} style={{ x: sx, y: sy }} className="inline-block">
      {char === " " ? " " : char}
    </motion.span>
  );
}

/** One headline line: masked slide-up reveal, then magnetic letters. */
function Line({
  text,
  index,
  revealed,
  reduce,
  pointerX,
  pointerY,
  measureSignal,
}: {
  text: string;
  index: number;
  revealed: boolean;
  reduce: boolean;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  measureSignal: number;
}) {
  // Clip during the reveal; open up afterwards so magnetic letters never clip.
  const [open, setOpen] = useState(false);

  return (
    <span
      className={cn("block", open ? "overflow-visible" : "overflow-hidden")}
      style={{ paddingBottom: "0.12em", marginBottom: "-0.12em" }}
    >
      <motion.span
        className="block"
        initial={{ y: "110%" }}
        animate={{ y: revealed ? "0%" : "110%" }}
        transition={{
          duration: reduce ? 0 : 1,
          ease: EASE,
          delay: reduce ? 0 : index * 0.12,
        }}
        onAnimationComplete={() => {
          if (revealed) setOpen(true);
        }}
      >
        {[...text].map((ch, i) => (
          <Letter
            key={i}
            char={ch}
            pointerX={pointerX}
            pointerY={pointerY}
            measureSignal={measureSignal}
          />
        ))}
      </motion.span>
    </span>
  );
}

export default function HeroHeadline({
  lines,
  className,
  trigger = "preloader",
  as: Tag = "h1",
}: {
  lines: string[];
  className?: string;
  trigger?: "preloader" | "scroll";
  as?: "h1" | "h2";
}) {
  const [revealed, setRevealed] = useState(false);
  const [reduce, setReduce] = useState(false);
  const [magnetic, setMagnetic] = useState(false);
  const [measureSignal, setMeasureSignal] = useState(0);
  const pointerX = useMotionValue(FAR);
  const pointerY = useMotionValue(FAR);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const prefersReduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    setReduce(prefersReduce);
    setMagnetic(fine && !prefersReduce);
    if (prefersReduce) {
      setRevealed(true);
      return;
    }
    if (trigger === "scroll") {
      const el = headingRef.current;
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.disconnect();
          }
        },
        { threshold: 0.15 },
      );
      observer.observe(el);
      return () => observer.disconnect();
    }
    return onPreloaderDone(() => setRevealed(true));
  }, [trigger]);

  // Re-measure resting positions once the reveal has settled.
  useEffect(() => {
    if (!revealed) return;
    const t = setTimeout(() => setMeasureSignal((s) => s + 1), 1400);
    return () => clearTimeout(t);
  }, [revealed]);

  return (
    <Tag
      ref={headingRef as React.RefObject<HTMLHeadingElement>}
      className={cn(className)}
      onMouseEnter={magnetic ? () => setMeasureSignal((s) => s + 1) : undefined}
      onMouseMove={
        magnetic
          ? (e: React.MouseEvent) => {
              pointerX.set(e.clientX);
              pointerY.set(e.clientY);
            }
          : undefined
      }
      onMouseLeave={
        magnetic
          ? () => {
              pointerX.set(FAR);
              pointerY.set(FAR);
            }
          : undefined
      }
    >
      {lines.map((line, i) => (
        <Line
          key={i}
          text={line}
          index={i}
          revealed={revealed}
          reduce={reduce}
          pointerX={pointerX}
          pointerY={pointerY}
          measureSignal={measureSignal}
        />
      ))}
    </Tag>
  );
}
