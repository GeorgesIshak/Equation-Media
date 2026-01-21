// components/sections/HeroHeading.tsx
import Heading from "@/components/ui/Heading";
import Button from "../ui/Button";

export default function HeroHeading() {
  return (
    <section className="flex flex-col items-center gap-6 w-full px-8 text-center">
      <Heading>
        Do you share our passion for moving <br /> people and business forward?
      </Heading>
      <Button>Discover more</Button>
    </section>
  );
}
