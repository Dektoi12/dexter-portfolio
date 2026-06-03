"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { markPreloaderDone } from "@/lib/preloader";
import { useLenis } from "@/components/SmoothScroll";
import { ScrollTrigger } from "@/lib/gsap";

const EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];
const DURATION = 2000; // counter run time (ms)

export default function Preloader() {
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(true);
  const lenis = useLenis();

  // Run the 0 → 100 counter once.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setCount(100);
      setVisible(false);
      markPreloaderDone();
      return;
    }

    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / DURATION, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        // hero reveal begins as the curtain lifts
        markPreloaderDone();
        setTimeout(() => setVisible(false), 300);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Keep scroll locked while the curtain is up.
  useEffect(() => {
    if (visible) {
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
    }
  }, [visible, lenis]);

  const release = () => {
    lenis?.start();
    document.documentElement.style.overflow = "";
    ScrollTrigger.refresh();
  };

  return (
    <AnimatePresence onExitComplete={release}>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[1000] flex flex-col justify-between bg-fg px-5 py-6 text-bg md:px-10 md:py-10"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.25em] text-bg/60">
            <span>Portfolio</span>
            <span>©2026</span>
          </div>

          {/* center wordmark */}
          <div className="flex flex-1 items-center justify-center">
            <div className="overflow-hidden">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, ease: EASE, delay: 0.1 }}
                className="block text-[18vw] font-bold uppercase leading-none tracking-tight md:text-[12vw]"
              >
                BDSN
              </motion.span>
            </div>
          </div>

          <div className="flex items-end justify-between">
            <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-bg/60">
              Loading
            </span>
            <span className="text-[16vw] font-bold leading-none tracking-tight md:text-[8vw]">
              {count}
              <span className="align-top text-[0.4em]">%</span>
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
