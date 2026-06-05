"use client";

import Image from "next/image";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import HeroHeadline from "@/components/HeroHeadline";
import MagneticButton from "@/components/ui/MagneticButton";
import AnimatedLink from "@/components/ui/AnimatedLink";

const SOCIALS = ["Instagram", "Facebook", "LinkedIn"];

const BIO =
  "WEBSITES THAT LOOK INCREDIBLE AND PERFORM EVEN BETTER. I HELP BUSINESSES, STARTUPS, AND INDIVIDUALS LAUNCH STANDOUT DIGITAL PRODUCTS — DESIGNING AND BUILDING IN WORDPRESS, WEBFLOW, AND FRAMER, PLUS STRONG DESIGN SYSTEMS AND BRANDING THAT SCALE WITH A TOUCH OF EFFICIENT AI AUTOMATION WORKFLOWS.";

export default function Contact() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      if (reduce) return;

      const portrait = root.querySelector<HTMLElement>(".portrait");
      const portraitImg = root.querySelector<HTMLElement>(".portrait-img");

      if (portrait) {
        gsap.from(portrait, {
          scale: 0.85,
          opacity: 0,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: portrait, start: "top 85%", once: true },
        });
      }
      if (portraitImg) {
        gsap.fromTo(
          portraitImg,
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: portrait ?? root,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      }
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      id="contact"
      className="relative flex flex-col items-center px-5 py-24 text-center md:px-10 md:py-40 lg:px-16"
    >
      <HeroHeadline
        lines={["GET IN TOUCH"]}
        as="h2"
        trigger="scroll"
        className="display-type text-fg"
      />

      <div className="mt-12">
        <MagneticButton
          href="mailto:dexterwebdev12@gmail.com"
          strength={0.4}
          className="rounded-full border border-fg px-8 py-4 text-xs font-semibold uppercase tracking-[0.15em] transition-colors duration-300 hover:bg-fg hover:text-bg"
        >
          LET'S TALK <span aria-hidden>→</span>
        </MagneticButton>
      </div>

      {/* portrait */}
      <div className="portrait relative mt-16 aspect-[4/5] w-[230px] overflow-hidden rounded-[50%] bg-surface sm:w-[300px] md:w-[340px]">
        {/* TODO: replace with your photo */}
        <div className="portrait-img absolute inset-[-10%]">
          <Image
            src="/placeholder-portrait.svg"
            alt="Portrait placeholder"
            fill
            sizes="340px"
            className="object-cover"
          />
        </div>
      </div>

      {/* bio / about */}
      <p className="mt-16 max-w-4xl text-base font-medium leading-relaxed tracking-[0.04em] text-muted sm:text-xl md:text-xl">
        {BIO}
      </p>

      {/* socials */}
      <nav className="mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-sm font-semibold uppercase tracking-[0.12em]">
        {SOCIALS.map((s) => (
          <AnimatedLink key={s} href="#" arrow="diagonal">
            {s}
          </AnimatedLink>
        ))}
      </nav>
    </section>
  );
}
