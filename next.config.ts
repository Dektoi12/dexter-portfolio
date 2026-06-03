import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Allow the local SVG placeholders to render through next/image.
    // Safe here because every source is a trusted file we ship in /public.
    dangerouslyAllowSVG: true,
    contentDispositionType: "inline",
  },
};

export default nextConfig;
