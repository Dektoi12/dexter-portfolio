"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "@/components/SmoothScroll";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const lenis = useLenis();
  const visibleSections = useRef(new Set<Element>());

  useEffect(() => {
    const targets = ["#top", "#contact"]
      .map((id) => document.querySelector(id))
      .filter(Boolean) as Element[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visibleSections.current.add(entry.target);
          else visibleSections.current.delete(entry.target);
        });
        setVisible(visibleSections.current.size === 0);
      },
      { threshold: 0.15 },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.6 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ y: -4, scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={scrollToTop}
          aria-label="Back to top"
          className="fixed bottom-6 right-5 z-50 flex items-center gap-2 rounded-full border border-white/25 bg-[#1f1f1f]/50 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#efe7da] shadow-[0_8px_32px_rgba(0,0,0,0.22),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-2xl md:bottom-10 md:right-10"
        >
          {/* bouncing arrow */}
          <motion.svg
            xmlns="http://www.w3.org/2000/svg"
            width="11"
            height="11"
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <line x1="7" y1="12" x2="7" y2="2" />
            <polyline points="3,6 7,2 11,6" />
          </motion.svg>
          Top
        </motion.button>
      )}
    </AnimatePresence>
  );
}
