import Image from "next/image";
import Link from "next/link";

type HeaderProps = {
  variant?: "light" | "dark";
};

export default function Header({ variant = "light" }: HeaderProps) {
  const isLight = variant === "light";

  return (
    <header
      className={`w-full py-6 ${
        isLight ? "bg-white" : "bg-[#87212E]"
      }`}
    >
      <div className="w-full px-20 flex items-center justify-between">
        {/* Logo */}
        <Image
          src={
            isLight
              ? "/images/logo-brand.svg" 
              : "/images/logo-white.svg" 
          }
          alt="Equation Media"
          width={160}
          height={40}
        />

        {/* Menu */}
        <nav className="flex gap-8">
          {["Home", "Who We Are", "What We Do", "Our Work", "Career"].map(
            (item) => (
              <Link
                key={item}
                href="#"
                className={`font-inter font-medium text-[18px] leading-[1.5] ${
                  isLight ? "text-[#87212E]" : "text-white"
                }`}
              >
                {item}
              </Link>
            )
          )}
        </nav>
      </div>
    </header>
  );
}
