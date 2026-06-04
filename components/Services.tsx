"use client";

import Image from "next/image";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import WorkedWith from "@/components/WorkedWith";

const SERVICES = [
  {
    tag: "UI/UX Design",
    heading: "Idea to Interface",
    body: "Thoughtful UI/UX design that makes every interaction feel natural and every screen feel intentional.",
    image: "/placeholder-wide.svg",
  },
  {
    tag: "Web Design & Development",
    heading: "Built for the Web",
    body: "Custom websites designed and developed on Wordpress, Webflow, and Framer — fast, responsive, and built to convert.",
    image: "/placeholder-wide.svg",
  },
  {
    tag: "AI Automations",
    heading: "Work Smarter",
    body: "AI-powered automations that eliminate repetitive tasks and free you up to focus on growing your business.",
    image: "/placeholder-wide.svg",
  },
  {
    tag: "Content & SEO",
    heading: "Be Found",
    body: "Strategic content and SEO that puts you in front of the right audience — and keeps them coming back.",
    image: "/placeholder-wide.svg",
  },
];

export default function Services() {
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const pin = pinRef.current;
      const track = trackRef.current;
      if (!pin || !track) return;

      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      if (reduce) return;

      const getDistance = () => track.scrollWidth - pin.offsetWidth;

      gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: pin,
          start: "top top",
          end: () => `+=${getDistance()}`,
          scrub: 2,
          pin: true,
          invalidateOnRefresh: true,
          snap: {
            snapTo: 1 / (SERVICES.length - 1),
            duration: { min: 0.6, max: 1 },
            delay: 0.2,
            ease: "power2.inOut",
          },
        },
      });
    },
    { scope: pinRef },
  );

  return (
    <section id="worked-with" className="bg-bg">
      {/* marquee at top */}
      <WorkedWith />


      {/* pinned horizontal scroll */}
      <div ref={pinRef} className="h-screen overflow-hidden bg-bg">
        <div ref={trackRef} className="flex h-full will-change-transform">
          {SERVICES.map((service, i) => {
            const flip = i % 2 !== 0;
            return (
              <div
                key={service.tag}
                className="flex h-full w-screen flex-shrink-0 items-center justify-center px-5 md:px-10 lg:px-16"
              >
                <div
                  className={`flex w-full max-w-6xl flex-col items-center gap-10 md:flex-row md:items-center md:gap-16 ${
                    flip ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* image */}
                  <div className="relative aspect-video w-full max-h-[45vh] overflow-hidden rounded-2xl bg-surface md:w-1/2">
                    <Image
                      src={service.image}
                      alt={`${service.tag} preview`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>

                  {/* text */}
                  <div className="flex flex-col gap-5 md:w-1/2">
                    <div className="flex items-center gap-4">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-muted">
                        {service.tag}
                      </span>
                      <span className="text-[11px] font-medium tracking-widest text-muted/50">
                        0{i + 1} / 0{SERVICES.length}
                      </span>
                    </div>
                    <h3 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-fg md:text-5xl lg:text-6xl">
                      {service.heading}
                    </h3>
                    <p className="max-w-md text-base leading-relaxed text-muted md:text-lg">
                      {service.body}
                    </p>

                    {/* progress dots */}
                    <div className="mt-2 flex gap-2">
                      {SERVICES.map((_, j) => (
                        <span
                          key={j}
                          className={`h-1 rounded-full transition-all ${
                            j === i
                              ? "w-6 bg-fg"
                              : "w-2 bg-fg/20"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
