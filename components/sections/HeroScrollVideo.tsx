"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function HeroScrollVideo() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Premium spring physics for 2026 buttery scrolling
  const smoothProgress = useSpring(scrollYProgress, { 
    stiffness: 80, 
    damping: 25, 
    restDelta: 0.001 
  });

  // VIDEO EXPANSION LOGIC
  const width = useTransform(smoothProgress, [0, 0.7], ["60%", "100%"]);
  const height = useTransform(smoothProgress, [0, 0.7], ["70vh", "100vh"]);
  const top = useTransform(smoothProgress, [0, 0.7], ["15vh", "0vh"]);

  // TRANSITION LOGIC (The "Cool" Factor)
  // As we reach the end, video sinks down, blurs, and scales slightly
  const videoSinkY = useTransform(smoothProgress, [0.8, 1], ["0%", "15%"]);
  const videoBlur = useTransform(smoothProgress, [0.8, 1], ["blur(0px)", "blur(12px)"]);
  const videoScale = useTransform(smoothProgress, [0.8, 1], [1, 0.92]);

  // UI TEXT LOGIC
  const opacity = useTransform(smoothProgress, [0, 0.2], [1, 0]);
  const bannerX = useTransform(smoothProgress, [0, 0.25], ["0px", "60px"]);

  return (
    <section ref={containerRef} className="relative h-[300vh] bg-white">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div className="relative h-full grid grid-cols-12 w-full">
          
          {/* VIDEO LAYER (z-10) */}
          <div className="col-span-7 h-full relative">
            <motion.div
              style={{ 
                width, 
                height, 
                top, 
                left: 0,
                y: videoSinkY,
                filter: videoBlur,
                scale: videoScale,
              }}
              className="fixed z-10 overflow-hidden origin-center shadow-2xl will-change-transform"
            >
              <video
                src="/videos/archtecture-video.webm"
                autoPlay loop muted playsInline
                className="h-full w-full object-cover"
              />
            </motion.div>
          </div>

          {/* TEXT BANNER LAYER (z-20) */}
          <div className="col-span-5 h-full relative flex flex-col justify-center pr-8">
            <motion.div 
              style={{ opacity, x: bannerX, zIndex: 20 }}
              className="relative"
            >
              <div className="absolute left-[-20px] top-[-120px] inline-block w-max max-w-[120%] bg-[#87212E] p-10 lg:p-14 shadow-2xl">
                <h1 className="text-3xl lg:text-4xl xl:text-5xl font-bold leading-[1.1] text-white">
                  Data-Driven <br/> Media Strategies<br/> That Drive <br/> Business Growth<br/> Across MENA
                </h1>
              </div>

              <div className="mt-72 pl-20">
                <div className="flex items-center gap-3">
                 
                    <ChevronDown size={20} className="text-[#87212E]" strokeWidth={3} />
               
                  <p className="text-[14px] uppercase tracking-widest text-[#87212E] font-normal">
                    Scroll to discover who we are
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
