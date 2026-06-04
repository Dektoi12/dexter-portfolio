"use client";

import ScrollHighlightText from "@/components/ui/ScrollHighlightText";
import HeroHeadline from "@/components/HeroHeadline";

export default function About() {
  return (
    <section
      id="about"
      className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-5 py-20 text-center md:px-10 lg:px-16"
    >
      {/* ── Video background ──────────────────────────── */}
      <div className="absolute inset-0 -z-10">
        {/* TODO: replace src with your background video */}
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        />
        {/* Placeholder shown until a real video src is set */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#2b2a28] via-[#1f1f1f] to-[#141312]" />
        {/* Legibility overlay */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* ── Heading ───────────────────────────────────── */}
      <HeroHeadline
        lines={["ABOUT ME"]}
        as="h2"
        trigger="scroll"
        className="display-type text-[#efe7da]"
      />

      {/* ── Body copy ─────────────────────────────────── */}
      <div className="mt-10 flex flex-col gap-3 text-[#efe7da]">
        <ScrollHighlightText
          text="NICE TO MEET YOU!"
          className="text-xl font-bold sm:text-2xl"
        />
        <ScrollHighlightText
          text="I'M DEXTER — DESIGN ENTHUSIAST, PROBLEM SOLVER, AND A FILIPINO LOCAL. WITH 5 YEARS OF WORK EXPERIENCE, I'M COMMITTED TO CREATING MEANINGFUL DIGITAL EXPERIENCES THAT MAKE A DIFFERENCE AND LEVERAGING DESIGN FOR POSITIVE CHANGE."
          className="mx-auto max-w-xl text-sm leading-relaxed sm:text-base"
        />
      </div>
    </section>
  );
}
