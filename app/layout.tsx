import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import { UIProvider } from "@/components/providers/UIProvider";
import Preloader from "@/components/Preloader";
import Cursor from "@/components/Cursor";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  // TODO: swap in your own name / role
  title: "Balavignesh — Senior Product Designer",
  description:
    "Product designer based in Bangalore, India, blending form & function seamlessly.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-bg text-fg antialiased">
        <SmoothScroll>
          <UIProvider>
            <Preloader />
            <Cursor />
            {children}
          </UIProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
