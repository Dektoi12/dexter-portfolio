"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { markPreloaderDone } from "@/lib/preloader";
import { useLenis } from "@/components/SmoothScroll";
import { ScrollTrigger } from "@/lib/gsap";

const EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];
const DURATION = 2000; // how long the spinner runs (ms)

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const lenis = useLenis();

  // Hold the curtain for DURATION, then hand off to the hero reveal.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setVisible(false);
      markPreloaderDone();
      return;
    }

    const done = setTimeout(() => {
      // hero reveal begins as the curtain lifts
      markPreloaderDone();
      setTimeout(() => setVisible(false), 300);
    }, DURATION);
    return () => clearTimeout(done);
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
          <div className="flex items-center justify-center text-[11px] font-medium uppercase tracking-[0.25em] text-bg/60">
            <span>Portfolio</span>
          </div>

          {/* clockwise loading spinner */}
          <div className="flex flex-1 items-center justify-center">
            <motion.div
              className="h-[16vw] w-[16vw] rounded-full border-[8px] border-bg/20 border-t-bg md:h-[6vw] md:w-[6vw] md:border-[10px]"
              animate={{ rotate: 360 }}
              transition={{ duration: 0.7, ease: "linear", repeat: Infinity }}
            />
          </div>

          <div className="flex items-end justify-center">
            <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-bg/60">
              DEX.
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
