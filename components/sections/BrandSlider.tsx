// components/BrandSlider.tsx
import Image from "next/image";

const BRANDS = [
  { src: "/images/always.png", name: "Always" },
    { src: "/images/lacnor.png", name: "Lacnor" },
  { src: "/images/michael-kors.png", name: "Michael Kors" },
  { src: "/images/hersheys.png", name: "Hershey's" },
  { src: "/images/promarche.png", name: "Promarche" },
  
];

export default function BrandSlider() {
  // Merge duplication and mapping for a cleaner JSX tree
  const marqueeItems = [...BRANDS, ...BRANDS];

  return (
    <section className="w-full bg-[#87212E] py-20">
      <div className="mask-fade relative overflow-hidden">
        <div className="animate-marquee items-center py-4">
          {marqueeItems.map((brand, i) => (
            <div 
              key={`${brand.name}-${i}`} 
              className="relative mx-10 h-16 w-48 flex-shrink-0 cursor-pointer transition-transform duration-300 hover:scale-110"
            >
              <Image
                src={brand.src}
                alt={`${brand.name} logo`}
                fill
                className="object-contain grayscale transition-all duration-500 hover:grayscale-0"
                sizes="200px"
                priority={i < 5}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
