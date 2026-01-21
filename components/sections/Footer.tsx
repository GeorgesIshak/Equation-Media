import Image from "next/image";
import Link from "next/link";
import { Montserrat } from "next/font/google";

const mont = Montserrat({ subsets: ["latin"], weight: ["300","400", "500", "700"] });

const navClass = "space-y-6 font-inter font-normal text-[16px] leading-[1.5]";

const socialLinks = [
  { href: "#", icon: "/icons/facebook.svg", label: "Facebook" },
  { href: "#", icon: "/icons/linkedin.svg", label: "LinkedIn" },
  { href: "#", icon: "/icons/youtube.svg", label: "YouTube" },
  { href: "#", icon: "/icons/instagram.svg", label: "Instagram" },
];

export default function Footer() {
  return (
    <footer className="bg-[#87212E] text-white">
<div className="w-full px-20 pt-16 pb-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        <div className="flex justify-center md:justify-start">
          <Link href="/">
            <Image
              src="/images/logo-white.svg"
              alt="Equation Media"
              width={180}
              height={50}
              priority
            />
          </Link>
        </div>

        <div>
          <ul className={navClass}>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/who-we-are">Who We Are</Link></li>
            <li><Link href="/what-we-do">What We Do</Link></li>
            <li><Link href="/our-work">Our Work</Link></li>
          </ul>
        </div>

        <div>
          <ul className={navClass}>
            <li><Link href="/careers">Careers</Link></li>
            <li><Link href="/contact">Contact Us</Link></li>
            <li><Link href="/privacy-policy">Privacy / Legal policies</Link></li>
          </ul>
        </div>

        <div className="flex flex-col">
          <div className="flex gap-6 mb-4 items-center">
            {socialLinks.map(({ href, icon, label }) => (
              <Link key={label} href={href} aria-label={label}>
                <Image src={icon} alt={label} width={37} height={25} />
              </Link>
            ))}
          </div>
          <p className={`${mont.className} text-[15px] font-light`}>
            © Equation Media. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
