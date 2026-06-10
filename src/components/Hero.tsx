import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-screen flex flex-col justify-end pb-24 md:pb-32 px-6 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.jpg"
          alt="Gimnasio elite de fondo"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent z-10"></div>
        <div className="absolute inset-0 bg-black/40 z-10"></div>
      </div>
      
      <div className="relative z-20 w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-end">
        <div>
          <span className="font-mono text-primary uppercase mb-6 block tracking-[0.3em] text-xs reveal">
            Performance Elite
          </span>
          <h1 className="font-display text-[12vw] md:text-[8vw] text-white mb-6 uppercase leading-[0.85] reveal font-black tracking-tighter">
            Entrena<br />
            <span className="text-gradient italic pr-4">Fuerte</span>.
          </h1>
        </div>
        
        <div className="reveal max-w-md pb-4" style={{ transitionDelay: "100ms" }}>
          <p className="font-body text-white/80 text-lg md:text-xl mb-8 leading-relaxed">
            Experimenta lo último en fitness de alto rendimiento. Precisión, fuerza y resistencia en un solo lugar.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#contacto" className="block w-full sm:w-auto">
              <button className="w-full bg-white text-black py-4 px-8 font-bold uppercase tracking-widest hover:bg-primary hover:text-white transition-all active:scale-95">
                Agenda tu Visita
              </button>
            </a>
            <a href="#planes" className="block w-full sm:w-auto">
              <button className="w-full border border-white/30 text-white py-4 px-8 font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all active:scale-95 backdrop-blur-sm">
                Ver Planes
              </button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
