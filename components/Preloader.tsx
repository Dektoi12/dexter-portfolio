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
          <div className="flex items-center justify-center text-[11px] font-medium uppercase tracking-[0.25em] text-bg/60">
            <span>Portfolio</span>
          </div>

          {/* battery icon */}
          <div className="flex flex-1 items-center justify-center">
            <div>
              <div className="flex items-center">
                {/* battery body */}
                <div className="relative h-[22vw] w-[56vw] rounded-[3vw] border-[3px] border-bg p-[5px] md:h-[11vw] md:w-[28vw] md:rounded-[2vw]">
                  {/* inner fill container */}
                  <div className="relative h-full w-full overflow-hidden rounded-[2.2vw] md:rounded-[1.4vw]">
                    {/* fill bar — grows left to right */}
                    <div
                      className="absolute inset-y-0 left-0 bg-bg"
                      style={{ width: `${count}%` }}
                    />
                  </div>
                </div>
                {/* nub */}
                <div className="h-[9vw] w-[2.5vw] rounded-r-[1vw] bg-bg md:h-[4.5vw] md:w-[1.2vw] md:rounded-r-[0.5vw]" />
              </div>
            </div>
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
