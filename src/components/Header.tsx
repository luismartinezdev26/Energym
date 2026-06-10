import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header className="fixed top-0 w-full z-50 mix-blend-difference text-white">
      <div className="flex justify-between items-center px-6 py-6 w-full max-w-7xl mx-auto">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/images/logo.png"
            alt="EnerGym Logo"
            width={28}
            height={28}
            className="object-contain invert"
          />
          <span className="font-display text-lg font-extrabold tracking-tight uppercase">
            EnerGym
          </span>
        </Link>
        <a href="#contacto" className="hidden sm:block">
          <span className="text-xs font-mono font-bold uppercase tracking-widest border-b border-white hover:text-primary hover:border-primary transition-colors pb-1">
            Agenda tu Visita
          </span>
        </a>
      </div>
    </header>
  );
}
