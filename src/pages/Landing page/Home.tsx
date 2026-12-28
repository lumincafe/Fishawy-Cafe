import { lazy, Suspense } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import TopSeller from "./components/TopSeller";
import StorySection from "./components/StorySection";
import Footer from "./components/Footer";
import { ArchBand } from "../../shared/heritage";
import Marquee from "../../shared/motion/Marquee";

const ProductsSlider = lazy(() => import("./components/ProductsSlider"));
export default function Home() {
  return (
    <main className="w-full relative overflow-hidden">
      <Header lightHero />
      <Hero />
      <div className="bg-[#F7F0E1] dark:bg-[#2A1810]"><ArchBand /></div>
      {/* Other sections */}
      <TopSeller />
      <Marquee
        className="bg-[#1E4D4A] dark:bg-[#17403D] text-[#F2E6D0]"
        items={["قهوة على أصلها", "FISHAWY CAIRO COFFEE", "قعدة زمان رجعت تاني", "COFFEE THE ORIGINAL WAY", "روح خان الخليلي", "CAIRO · KHAN EL-KHALILI"]}
      />
      <StorySection />
      <Suspense fallback={<div className="min-h-[60vh]" />}>
        <ProductsSlider />
      </Suspense>
      <Footer />
    </main>
  );
}