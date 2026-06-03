"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type AnimatedLinkProps = {
  href?: string;
  children: ReactNode;
  className?: string;
  arrow?: "right" | "diagonal" | "none";
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
};

const ARROWS: Record<string, string> = { right: "→", diagonal: "↗" };

/**
 * Text link with a vertical label-swap on hover: the label slides up and out
 * while an identical copy slides in from below.
 */
export default function AnimatedLink({
  href = "#",
  children,
  className,
  arrow = "none",
  onClick,
}: AnimatedLinkProps) {
  const Content = (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
      {children}
      {arrow !== "none" && (
        <span aria-hidden className="text-[0.85em]">
          {ARROWS[arrow]}
        </span>
      )}
    </span>
  );

  return (
    <a
      href={href}
      onClick={onClick}
      data-cursor=""
      className={cn(
        "group relative inline-flex overflow-hidden leading-none",
        className,
      )}
    >
      <span className="inline-block transition-transform duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-[120%]">
        {Content}
      </span>
      <span
        aria-hidden
        className="absolute inset-0 inline-flex translate-y-[120%] transition-transform duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0"
      >
        {Content}
      </span>
    </a>
  );
}
