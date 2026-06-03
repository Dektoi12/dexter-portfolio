import Hero from "@/components/Hero";
import About from "@/components/About";
import WorkedWith from "@/components/WorkedWith";
import Work from "@/components/Work";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <WorkedWith />
      <Work />
      <Contact />
      <Footer />
    </main>
  );
}
