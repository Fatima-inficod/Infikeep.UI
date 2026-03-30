import Navbar from "@/components/Navbar";
import TravelingHeroSection from "@/components/sections/TravelingHeroSection";
import StepsSection from "@/components/sections/StepsSection";
import ShowcaseSection from "@/components/sections/ShowcaseSection";
import MissionSection from "@/components/sections/MissionSection";
import BackgroundText from "@/components/BackgroundText";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";

export default function Home() {
  return (
    <SmoothScroll>
      <CustomCursor />
      <main className="relative bg-white cursor-none">
        <BackgroundText />
        <Navbar />
        
        {/* Section 1 & 2: Traveling Phone Logic */}
        <TravelingHeroSection />

        {/* Section 3: Simple Steps (Curtain Reveal) */}
        <StepsSection />

        {/* Section 4: Showcase (Letter Reveal & Masonry) */}
        <ShowcaseSection />

        {/* Section 5: Mission (Video Finish) */}
        <MissionSection />
      </main>
    </SmoothScroll>
  );
}
