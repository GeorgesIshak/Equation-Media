import Header from "@/components/sections/Header";
import Footer from "@/components/sections/Footer";
import BrandSlider from "@/components/sections/BrandSlider";
import HeroHeading from "@/components/sections/HeroHeading";
import HeroScrollVideo from "@/components/sections/HeroScrollVideo";
import WorkSlider from "@/components/sections/WorkSlider";
import CoreServicesSection from "@/components/sections/CoreServices";
import AboutCompany from "@/components/sections/AboutCompany";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header variant="light" />

      <main className="flex flex-col">
        {/* BACKGROUND LAYER */}
        <HeroScrollVideo />

        {/* FOREGROUND LAYER (The Transition)
            - mt-[-15vh]: Pulls the content up so it reveals over the video earlier.
            - mask-image: Creates a soft feathering effect on the top edge.
            - z-30: Keeps it above the fixed video.
        */}
        <div className="relative z-30 bg-white mt-[-15vh] [mask-image:linear-gradient(to_bottom,transparent,black_200px)]">
          <div className="flex flex-col gap-24 pt-48 pb-24">
            <AboutCompany />
            <CoreServicesSection />
               <WorkSlider />
            <BrandSlider />
            <HeroHeading />
         
          </div>
        </div>
      </main>

      <div className="relative z-30 bg-white">
        <Footer />
      </div>
    </div>
  );
}
