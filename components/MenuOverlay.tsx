"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useUI } from "@/components/providers/UIProvider";
import { useLenis } from "@/components/SmoothScroll";
import AnimatedLink from "@/components/ui/AnimatedLink";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const ITEMS = [
  { label: "About", target: "#about" },
  { label: "Projects", target: "#work" },
  { label: "Services", target: "#worked-with" },
  { label: "Contact", target: "#contact" },
];

const SOCIALS = ["Instagram", "LinkedIn", "Facebook"];

const list = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.25 } },
  exit: { transition: { staggerChildren: 0.04, staggerDirection: -1 } },
};
const item = {
  hidden: { y: "110%" },
  show: { y: 0, transition: { duration: 0.8, ease: EASE } },
  exit: { y: "110%", transition: { duration: 0.4, ease: EASE } },
};

function SlidingLabel({ label }: { label: string }) {
  return (
    <span className="flex" aria-hidden>
      {label.split("").map((char, i) => (
        <span key={i} className="relative inline-block overflow-hidden">
          {/* visible layer — slides out upward on hover */}
          <span
            className="block transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full"
            style={{ transitionDelay: `${i * 28}ms` }}
          >
            {char === " " ? " " : char}
          </span>
          {/* incoming layer — starts below, slides up into view on hover */}
          <span
            className="absolute left-0 top-full block w-full transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full"
            style={{ transitionDelay: `${i * 28}ms` }}
          >
            {char === " " ? " " : char}
          </span>
        </span>
      ))}
    </span>
  );
}

export default function MenuOverlay() {
  const { menuOpen, setMenuOpen } = useUI();
  const lenis = useLenis();

  // Lock scroll while open.
  useEffect(() => {
    if (menuOpen) {
      lenis?.stop();
      if (!lenis) document.documentElement.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.documentElement.style.overflow = "";
    }
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = "";
    };
  }, [menuOpen, lenis]);

  // Close on Escape.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setMenuOpen]);

  const go =
    (target: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      lenis?.start(); // restart before closing so scroll fires on a live instance
      setMenuOpen(false);
      requestAnimationFrame(() => {
        const el = document.querySelector(target);
        if (!el) return;
        if (lenis) lenis.scrollTo(el as HTMLElement, { offset: 0 });
        else (el as HTMLElement).scrollIntoView({ behavior: "smooth" });
      });
    };

  return (
    <AnimatePresence>
      {menuOpen && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col bg-fg text-bg"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          {/* top bar */}
          <div className="flex items-center justify-between px-5 py-6 md:px-10 lg:px-16">
            <a
              href="#top"
              onClick={go("#top")}
              data-cursor=""
              className="text-lg font-bold tracking-tight transition-opacity hover:opacity-60"
            >
              DEX.
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              data-cursor=""
              aria-label="Close menu"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-current transition-opacity hover:opacity-60"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              >
                <line x1="2" y1="2" x2="14" y2="14" />
                <line x1="14" y1="2" x2="2" y2="14" />
              </svg>
            </button>
          </div>

          {/* nav */}
          <motion.nav
            variants={list}
            initial="hidden"
            animate="show"
            exit="exit"
            className="flex flex-1 flex-col justify-center gap-1 px-5 md:px-10 lg:px-16"
          >
            {ITEMS.map((it) => (
              <div key={it.label} className="overflow-hidden">
                <motion.a
                  variants={item}
                  href={it.target}
                  onClick={go(it.target)}
                  data-cursor=""
                  aria-label={it.label}
                  className="group block w-fit text-[16vw] font-bold uppercase leading-[1.05] tracking-tight md:text-[11vw] lg:text-[9vw]"
                >
                  <SlidingLabel label={it.label} />
                </motion.a>
              </div>
            ))}
          </motion.nav>

          {/* footer — socials, left-aligned with a diagonal icon */}
          <div className="flex flex-wrap gap-x-8 gap-y-3 px-5 py-8 text-xs font-medium uppercase tracking-[0.16em] text-bg md:px-10 lg:px-16">
            {SOCIALS.map((s) => (
              <AnimatedLink key={s} href="#" arrow="diagonal">
                {s}
              </AnimatedLink>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
