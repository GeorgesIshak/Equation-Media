"use client";

import React, { useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import Heading from "../ui/Heading";

const items = [
  { title: "Chivas Regal", image: "/images/work1.png" },
  { title: "Aston Martin", image: "/images/work2.png" },
  { title: "Hersheys", image: "/images/work3.png" },
  { title: "Chivas Regal", image: "/images/work1.png" },
  { title: "Aston Martin", image: "/images/work2.png" },
  { title: "Hersheys", image: "/images/work3.png" },
];

export default function WorkSlider() {
  // 1. Initialize Embla
  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    loop: true, 
    align: "start",
    slidesToScroll: 1 
  });

  // 2. Button logic
  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  return (
    <section className="bg-white overflow-hidden w-full px-6 lg:px-20">
      <div className=" mx-auto">
        
        <div className="mb-12">
          <Heading>Our work in action</Heading>
        </div>

        <div className="relative">
          {/* NAVIGATION ARROWS */}
          <button 
            onClick={scrollPrev}
            className="absolute -left-4 lg:-left-16 top-1/2 -translate-y-1/2 z-30 text-[#87212E] transition-transform hover:scale-110 active:scale-95"
          >
            <ChevronLeft size={48} strokeWidth={1} />
          </button>

          <button 
            onClick={scrollNext}
            className="absolute -right-4 lg:-right-16 top-1/2 -translate-y-1/2 z-30 text-[#87212E] transition-transform hover:scale-110 active:scale-95"
          >
            <ChevronRight size={48} strokeWidth={1} />
          </button>

          {/* EMBLA VIEWPORT */}
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-8"> {/* This is the "Container" */}
              {items.map((item, index) => (
                <div
                  key={index}
                  className="relative flex-[0_0_100%] md:flex-[0_0_calc(33.333%-22px)] min-w-0 h-[480px] group cursor-pointer overflow-hidden shadow-lg"
                >
                  {/* IMAGE */}
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                  />

                  {/* GRADIENT OVERLAY */}
                  <div 
                    className="absolute inset-0 z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                      background: "linear-gradient(to bottom, rgba(135, 33, 46, 0.6) 0%, transparent 100%)",
                    }}
                  />

                  {/* CONTENT */}
                  <div className="absolute bottom-0 left-0  z-20 p-4 text-white flex flex-col ">
                    <p className="text-2xl font-bold font-mont mb-4 transition-transform duration-500 group-hover:-translate-y-2">
                      {item.title}
                    </p>
                    
                    <div className="opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:-translate-y-2">
                      <Image 
                        src="/icons/white-arrow.svg" 
                        alt="Arrow" 
                        width={30} 
                        height={30} 
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
