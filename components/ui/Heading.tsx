"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitText from "gsap/SplitText";

gsap.registerPlugin(SplitText, ScrollTrigger);

export default function Heading({ children }: { children: React.ReactNode }) {
  const headingRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    if (!headingRef.current) return;

    const split = new SplitText(headingRef.current, {
      type: "chars, words",
    });

    const animation = gsap.from(split.chars, {
      scrollTrigger: {
        trigger: headingRef.current,
        start: "top 85%",
        // RESTART: plays the animation from the beginning
        // RESET: puts the characters back to their hidden state when you leave
        toggleActions: "restart pause resume reset", 
      },
      x: 60,
      opacity: 0,
      rotateY: 45,
      duration: 1,
      ease: "power4.out",
      stagger: {
        amount: 0.9,
      },
    });

    return () => {
      animation.kill();
      split.revert();
      // Only kill the triggers for this specific component
      ScrollTrigger.getAll().forEach(t => {
          if (t.vars.trigger === headingRef.current) t.kill();
      });
    };
  }, []);

  return (
    <h2
      ref={headingRef}
      className="text-[#87212E] font-mont font-black text-[48px] leading-tight"
      // Added style to prevent flickering before JS loads
      style={{ perspective: "1000px" }} 
    >
      {children}
    </h2>
  );
}
