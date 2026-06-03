"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";

// Edit this list — paste the full set of words here and they just work.
const WORDS = [
  "Automations",
  "Product",
  "Shopify",
  "Design",
  "UI",
  "UX",
  "Development",
  "Web",
  "Typography",
  "AI",
  "CMS",
  "SEO",
  "E-Commerce",
  "Research",
  "Design Systems",
  "Illustration",
  "CRM",
  "Branding",
  "Motion",
  "Graphics"
];

const MIN_OPACITY = 0.12;
const FALLOFF = 1.4;

export default function WorkedWith() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;

      const track = root.querySelector<HTMLElement>(".ww-track");
      const words = gsap.utils.toArray<HTMLElement>(root.querySelectorAll(".ww-word"));
      if (!track || !words.length) return;

      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      // Spotlight: brighten words near the horizontal center, fade toward edges.
      const updateOpacity = () => {
        const mid = window.innerWidth / 2;
        const maxDist = window.innerWidth / 2;
        for (const w of words) {
          const r = w.getBoundingClientRect();
          const center = r.left + r.width / 2;
          const dist = Math.abs(center - mid) / maxDist;
          const opacity = Math.max(
            MIN_OPACITY,
            1 - Math.pow(Math.min(dist, 1), FALLOFF),
          );
          w.style.opacity = String(opacity);
        }
      };

      if (reduce) {
        words.forEach((w) => (w.style.opacity = "1"));
        return;
      }

      // Seamless right→left loop: the row is duplicated, so -50% lands exactly
      // on the start of the second copy.
      const tween = gsap.to(track, {
        xPercent: -50,
        ease: "none",
        duration: WORDS.length * 2.4,
        repeat: -1,
      });

      gsap.ticker.add(updateOpacity);

      return () => {
        gsap.ticker.remove(updateOpacity);
        tween.kill();
      };
    },
    { scope: ref },
  );

  // Duplicate the list once for a seamless loop.
  const loop = [...WORDS, ...WORDS];

  return (
    <section
      id="worked-with"
      ref={ref}
      className="relative overflow-hidden bg-bg py-20 md:py-28 lg:py-32"
    >
      <p className="mb-8 text-center text-[11px] font-semibold uppercase tracking-[0.25em] text-muted md:mb-12">
        I Worked With
      </p>

      <div className="w-full overflow-hidden">
        <div className="ww-track flex w-max flex-nowrap items-center will-change-transform">
          {loop.map((word, i) => (
            <span
              key={i}
              aria-hidden={i >= WORDS.length}
              className="ww-word flex shrink-0 items-center text-4xl font-extrabold uppercase tracking-tight text-fg sm:text-6xl lg:text-7xl"
            >
              {word}
              <span className="mx-6 sm:mx-10">,</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
