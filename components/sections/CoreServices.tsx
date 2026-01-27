"use client";

import Image from "next/image";
import Heading from "../ui/Heading";

const services = [
  {
    title: "Brand Strategy",
    description:
      "We define clear brand positioning, messaging, and identity systems that connect emotionally and drive long-term growth.",
    image: "/images/work1.png",
  },
  {
    title: "Creative Direction",
    description:
      "From concept to execution, we craft compelling creative ideas that bring brands to life across all touchpoints.",
    image: "/images/work2.png",
  },
  {
    title: "Content Production",
    description:
      "High-quality video, photography, and digital content designed to capture attention and tell powerful stories.",
    image: "/images/work3.png",
  },
  {
    title: "Brand Strategy",
    description:
      "We define clear brand positioning, messaging, and identity systems that connect emotionally and drive long-term growth.",
    image: "/images/work1.png",
  },
  {
    title: "Creative Direction",
    description:
      "From concept to execution, we craft compelling creative ideas that bring brands to life across all touchpoints.",
    image: "/images/work2.png",
  },
  {
    title: "Content Production",
    description:
      "High-quality video, photography, and digital content designed to capture attention and tell powerful stories.",
    image: "/images/work3.png",
  },
];

export default function CoreServicesSection() {
  return (
    <section className="bg-white w-full px-20">
      <div className="mx-auto ">

        {/* HEADING */}
        <div className="mb-12">
          <Heading>Core Services</Heading>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-13 gap-6">
          {services.map((service, index) => {
            const isFirst = index === 0;
            const isLast = index === services.length - 1;

            return (
              <div
                key={index}
                className={`
                  relative h-[400px] overflow-hidden group rounded-md shadow-lg cursor-pointer
                  ${isFirst || isLast ? "md:col-span-5" : "md:col-span-4"}
                `}
              >
                {/* IMAGE */}
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                />

                {/* GRADIENT */}
                <div
                  className="
                    absolute inset-0 z-10
                    bg-gradient-to-b from-[#87212E]/70 via-[#87212E]/40 to-transparent
                    -translate-y-full
                    transition-transform duration-500
                    group-hover:translate-y-0
                  "
                />

                {/* CONTENT */}
                <div className="absolute inset-0 z-20 p-8 flex flex-col justify-end text-white">
                  
                  {/* TITLE */}
                  <h3 className="text-3xl font-black font-mont leading-[0.8]">
                    {service.title}
                  </h3>

                  {/* DESCRIPTION + ARROW */}
                  <div
                    className="
                      grid grid-rows-[0fr] opacity-0
                      transition-all duration-500 ease-in-out
                      group-hover:grid-rows-[1fr]
                      group-hover:opacity-100
                      group-hover:mt-4
                    "
                  >
                    <div className="overflow-hidden">
                      <div className="flex items-end justify-between gap-4">
                        <p className="text-sm leading-relaxed">
                          {service.description}
                        </p>

                        <Image
                          src="/icons/white-arrow.svg"
                          alt="Arrow"
                
                          width={22}
                          height={22}
                        />
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
