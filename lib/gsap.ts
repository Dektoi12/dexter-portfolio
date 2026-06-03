import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register at module load (runs before any component effect), client-side only.
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };
