"use client";

import React from "react";
import RevealText from "@/components/ui/RevealText";
import HeroHeadline from "@/components/HeroHeadline";
import MagneticButton from "@/components/ui/MagneticButton";
import DarkModeToggle from "@/components/ui/DarkModeToggle";
import LiveClock from "@/components/ui/LiveClock";
import { useUI } from "@/components/providers/UIProvider";
import { useLenis } from "@/components/SmoothScroll";

function MenuButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Open menu"
      data-cursor=""
      className="text-[11px] font-semibold uppercase tracking-[0.18em] transition-opacity hover:opacity-60"
    >
      Menu
    </button>
  );
}

export default function Hero() {
  const { setMenuOpen } = useUI();
  const lenis = useLenis();

  const goToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.querySelector("#contact");
    if (!el) return;
    if (lenis) lenis.scrollTo(el as HTMLElement, { offset: 0 });
    else el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="top"
      className="relative flex min-h-svh flex-col px-5 py-6 md:px-10 md:py-8 lg:px-16"
    >
      {/* top bar */}
      <header className="flex items-center justify-between">
        <DarkModeToggle />
        <MenuButton onClick={() => setMenuOpen(true)} />
        <MagneticButton
          href="#contact"
          onClick={goToContact}
          strength={0.3}
          className="rounded-full border border-fg px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.15em] transition-colors duration-300 hover:bg-fg hover:text-bg"
        >
          Get In Touch <span aria-hidden>→</span>
        </MagneticButton>
      </header>

      {/* center headline */}
      <div
        className="flex flex-1 flex-col items-center justify-center py-16 text-center"
        style={{ "--text-display": "clamp(2rem, 10vw, 7.5rem)" } as React.CSSProperties}
      >
        <HeroHeadline
          lines={["PIXEL-PERFECT", "PURPOSE-DRIVEN"]}
          className="display-type text-fg"
        />
        <RevealText
          as="p"
          splitBy="lines"
          trigger="load"
          delay={0.5}
          stagger={0.1}
          duration={0.9}
          lines={[
            "UI/UX AND WEB DESIGN THAT BALANCES AESTHETICS WITH USABILITY",
            "SO YOUR BRAND FEELS EFFORTLESS TO USE AND IMPOSSIBLE TO FORGET",
          ]}
          className="mt-7 max-w-2xl text-[11px] font-medium uppercase leading-relaxed tracking-[0.16em] text-muted sm:text-xs"
        />
      </div>

      {/* bottom bar */}
      <footer className="flex items-end justify-between text-[11px] font-medium uppercase tracking-[0.15em]">
        <span className="text-muted">
          AI | UI/UX | Web Designer
          <span className="mx-1.5 text-subtle">|</span>
          <span className="font-extrabold text-fg">Dexter</span>
        </span>
        <span className="text-right text-muted">
          <LiveClock />
        </span>
      </footer>
    </section>
  );
}
