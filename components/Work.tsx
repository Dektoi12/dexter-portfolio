"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import RevealText from "@/components/ui/RevealText";

type Project = {
  title: string;
  description: string;
  image: string;
};

// TODO: swap titles, descriptions, links and images for your own work.
const PROJECTS: Project[] = [
  {
    title: "Project One",
    description: "A responsive marketing website designed and built in Webflow",
    image: "/placeholder-wide.svg",
  },
  {
    title: "Project Two",
    description: "An e-commerce storefront with a scalable design system",
    image: "/placeholder-wide.svg",
  },
  {
    title: "Project Three",
    description: "A brand identity and portfolio site built in Framer",
    image: "/placeholder-wide.svg",
  },
  {
    title: "Project Four",
    description: "A SaaS dashboard UI with a component-based design system",
    image: "/placeholder-wide.svg",
  },
  {
    title: "Project Five",
    description: "A content-driven blog and landing page with AI automation workflows",
    image: "/placeholder-wide.svg",
  },
];

function ProjectCard({ project }: { project: Project }) {
  const ref = useRef<HTMLAnchorElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;

      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      if (reduce) return;

      // vertical parallax: image drifts at ~50 % of scroll speed
      const parallax = root.querySelector<HTMLElement>(".parallax");
      if (parallax) {
        gsap.fromTo(
          parallax,
          { yPercent: -15 },
          {
            yPercent: 15,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          },
        );
      }

      // fade the description + button up when the card enters
      const meta = root.querySelector<HTMLElement>(".card-meta");
      if (meta) {
        gsap.from(meta, {
          y: 40,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: root, start: "top 65%", once: true },
        });
      }
    },
    { scope: ref },
  );

  return (
    <a
      ref={ref}
      href="#"
      data-cursor="View Project"
      aria-label={`${project.title} — view project`}
      className="group relative flex h-svh min-h-[560px] w-full items-center overflow-hidden"
    >
      {/* parallax layer — oversized vertically so yPercent travel never exposes edges */}
      <div className="parallax absolute inset-x-0 -top-[25%] -bottom-[25%] will-change-transform">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-[900ms] ease-out group-hover:scale-105"
          style={{ backgroundImage: `url('${project.image}')` }}
          role="img"
          aria-label={`${project.title} preview`}
        />
      </div>

      {/* legibility overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/40" />

      {/* content */}
      <div className="relative z-10 flex w-full flex-col items-center gap-6 px-5 text-center md:px-10 lg:px-16">
        <RevealText
          as="h2"
          splitBy="words"
          trigger="scroll"
          stagger={0.08}
          start="top 75%"
          text={project.title.toUpperCase()}
          className="text-5xl font-bold uppercase leading-[0.95] tracking-tight text-[#efe7da] sm:text-7xl lg:text-8xl"
        />
        <div className="card-meta">
          <p className="text-base font-medium text-[#efe7da]/85 sm:text-lg">
            {project.description}
          </p>
        </div>
      </div>
    </a>
  );
}

export default function Work() {
  return (
    <section id="work" className="relative">
      {PROJECTS.map((project) => (
        <ProjectCard key={project.title} project={project} />
      ))}
    </section>
  );
}
