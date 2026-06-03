"use client";

import { useLenis } from "@/components/SmoothScroll";
import AnimatedLink from "@/components/ui/AnimatedLink";

export default function Footer() {
  const lenis = useLenis();

  const toTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (lenis) lenis.scrollTo(0, { duration: 1.6 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="flex items-center justify-between border-t border-line px-5 py-8 text-xs font-medium uppercase tracking-[0.14em] text-fg md:px-10 md:text-sm lg:px-16">
      <span>
        ©2026 {/* TODO: your brand */}
        <span className="text-muted">BDSN.CLUB</span>
      </span>
      <AnimatedLink href="#" onClick={toTop}>
        Go back to top
      </AnimatedLink>
    </footer>
  );
}
