'use client';

import Image from 'next/image';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, SplitText);
}

export default function AboutCompany() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const paraRef = useRef(null);
  const buttonRef = useRef(null);

  useGSAP(() => {
    // 1. Split the Text
    const titleSplit = new SplitText(titleRef.current, { type: "chars" });
    const paraSplit = new SplitText(paraRef.current, { type: "lines" });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 75%",
        toggleActions: "play none none reverse",
      }
    });

    // 2. Title Animation (Characters)
    tl.from(titleSplit.chars, {
      opacity: 0,
      x: 20,
      rotateY: 45,
      duration: 0.8,
      stagger: 0.03,
      ease: "power3.out",
    });

    // 3. Paragraph Animation (Lines)
    tl.from(paraSplit.lines, {
      opacity: 0,
      y: 30,
      duration: 1,
      stagger: 0.2,
      ease: "power3.out",
    }, "-=0.5");

    // 4. Button Animation (From Left)
    tl.from(buttonRef.current, {
      opacity: 0,
      x: 250,
      duration: 0.8,
      ease: "power3.out",
    }, "-=0.7");

    // 5. Large Image Reveal (Clip Path + Scale)
    tl.from(".large-image-box", {
      clipPath: "inset(0 0 100% 0)", // Reveals from top to bottom
      scale: 1.1,
      duration: 1.5,
      ease: "expo.inOut",
    }, "-=1.1");

    // 6. Small Image Reveal (Slide from left)
    tl.from(".small-image-box", {
      x: -100,
      opacity: 0,
      duration: 1.2,
      ease: "power4.out",
    }, "-=1");

    return () => {
      titleSplit.revert();
      paraSplit.revert();
    };
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="relative bg-[#8B1F2D] overflow-hidden">
      <div className="mx-auto px-6 lg:px-20 py-24 grid grid-cols-1 lg:grid-cols-2 items-center gap-16">

        {/* LEFT CONTENT */}
        <div className="text-white relative z-10">
          <h2 
            ref={titleRef} 
            className="text-4xl lg:text-5xl font-bold mb-6"
            style={{ perspective: "1000px" }}
          >
            About the company
          </h2>

          <p ref={paraRef} className="text-white/80 max-w-md mb-8 leading-relaxed">
            Equation Media is an independent agency designed for a world in motion.
            We blend data intelligence with cultural understanding to deliver
            connected media strategies that drive impact and performance.
          </p>

          <button 
            ref={buttonRef}
            className="border border-white px-6 py-3 text-sm uppercase tracking-wide hover:bg-white hover:text-[#8B1F2D] transition-colors duration-300"
          >
            Discover more
          </button>
        </div>

        {/* RIGHT VISUAL */}
        <div className="relative h-[520px]">
          {/* Large Image Wrapper */}
          <div className="large-image-box absolute right-0 top-0 w-[75%] h-full overflow-hidden">
            <Image
              src="/images/image2.png"
              alt="Architecture hallway"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Small Overlapping Image Wrapper */}
          <div className="small-image-box absolute left-[-20px] lg:left-[-100px] bottom-[58px] w-[55%] h-[240px] shadow-2xl z-20 overflow-hidden">
            <Image
              src="/images/image1.png"
              alt="Modern architecture"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
