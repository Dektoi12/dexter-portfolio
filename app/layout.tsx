import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import { UIProvider } from "@/components/providers/UIProvider";
import Preloader from "@/components/Preloader";
import Cursor from "@/components/Cursor";
import BackToTop from "@/components/BackToTop";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  // TODO: swap in your own name / role
  title: "Dexter | Web Designer",
  description:
    "Web designer crafting pixel-perfect, purpose-driven digital products.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-bg text-fg antialiased" suppressHydrationWarning>
        <SmoothScroll>
          <UIProvider>
            <Preloader />
            <Cursor />
            <BackToTop />
            {children}
          </UIProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
