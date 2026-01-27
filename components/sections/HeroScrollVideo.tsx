"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ChevronDown } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";

if (typeof window !== "undefined") {
  gsap.registerPlugin(SplitText);
}

export default function HeroScrollVideo() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const h1Ref = useRef<HTMLHeadingElement | null>(null);

  // --- GSAP SPLIT TEXT ANIMATION ---
  useGSAP(() => {
    if (!h1Ref.current) return;

    // Split text into characters
    const split = new SplitText(h1Ref.current, { type: "chars" });

    // Slow character reveal
    gsap.from(split.chars, {
      opacity: 0,
      y: 20,
      rotateX: -90,
      stagger: 0.05, // Increase this for "Slower" effect
      duration: 0.2,
      ease: "power4.out",
      delay: 0.2, // Delay so it starts after page load
    });

    return () => split.revert();
  }, { scope: containerRef });

  // --- EXISTING FRAMER MOTION SCROLL LOGIC ---
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, { 
    stiffness: 80, 
    damping: 25, 
    restDelta: 0.001 
  });

  const width = useTransform(smoothProgress, [0, 0.7], ["60%", "100%"]);
  const height = useTransform(smoothProgress, [0, 0.7], ["70vh", "100vh"]);
  const top = useTransform(smoothProgress, [0, 0.7], ["15vh", "0vh"]);
  const videoSinkY = useTransform(smoothProgress, [0.8, 1], ["0%", "15%"]);
  const videoBlur = useTransform(smoothProgress, [0.8, 1], ["blur(0px)", "blur(12px)"]);
  const videoScale = useTransform(smoothProgress, [0.8, 1], [1, 0.92]);
  const opacity = useTransform(smoothProgress, [0, 0.2], [1, 0]);
  const bannerX = useTransform(smoothProgress, [0, 0.25], ["0px", "60px"]);

  return (
    <section ref={containerRef} className="relative h-[300vh] bg-white">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div className="relative h-full grid grid-cols-12 w-full">
          
          {/* VIDEO LAYER */}
          <div className="col-span-7 h-full relative">
            <motion.div
              style={{ width, height, top, left: 0, y: videoSinkY, filter: videoBlur, scale: videoScale }}
              className="fixed z-10 overflow-hidden origin-center shadow-2xl will-change-transform"
            >
              <video
                src="/videos/archtecture-video.webm"
                autoPlay loop muted playsInline
                className="h-full w-full object-cover"
              />
            </motion.div>
          </div>

          {/* TEXT BANNER LAYER */}
          <div className="col-span-5 h-full relative flex flex-col justify-center pr-8">
            <motion.div 
              style={{ opacity, x: bannerX, zIndex: 20 }}
              className="relative"
            >
              <div className="absolute left-[-20px] top-[-120px] inline-block w-max max-w-[120%] bg-[#87212E] p-10 lg:p-14 shadow-2xl">
                {/* ref={h1Ref} added here for GSAP */}
                <h1 ref={h1Ref} className="text-3xl lg:text-4xl xl:text-5xl font-bold leading-[1.1] text-white">
                  Data-Driven <br/> Media Strategies<br/> That Drive <br/> Business Growth<br/> Across MENA
                </h1>
              </div>

              <div className="mt-72 pl-20">
               <motion.div
  initial={{ x: 80, opacity: 0 }}
  animate={{ x: 0, opacity: 1 }}
  transition={{
    duration: 0.8,
    ease: "easeOut",
    delay: 1.8,
  }}
  className="flex items-center gap-3"
>
  <ChevronDown
    size={20}
    className="text-[#87212E]"
    strokeWidth={3}
  />

  <p className="text-[14px] uppercase tracking-widest text-[#87212E] font-normal">
    Scroll to discover who we are
  </p>
</motion.div>

              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
