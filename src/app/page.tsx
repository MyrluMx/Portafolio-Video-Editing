import { Hero } from "@/components/Hero";
import { BentoGrid } from "@/components/BentoGrid";
import { About } from "@/components/About";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050505] w-full selection:bg-white/20">
      <Hero />
      <BentoGrid />
      <About />
      <Footer />
    </main>
  );
}
