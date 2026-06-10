import Image from "next/image";

export default function CTA() {
  return (
    <section className="relative py-32 md:py-48 px-6 overflow-hidden text-center border-y border-outline-variant/20">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/cta-bg.jpg"
          alt="Persona entrenando"
          fill
          className="object-cover opacity-30 grayscale hover:grayscale-0 transition-all duration-[2s]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-background/60 mix-blend-multiply"></div>
      </div>
      
      <div className="relative z-10 max-w-4xl mx-auto">
        <h2 className="font-display text-[14vw] md:text-[10vw] uppercase mb-8 font-black tracking-tighter leading-[0.85] reveal">
          ¿Listo<br />
          <span className="text-gradient italic">Para Esto?</span>
        </h2>
        
        <p className="text-white/80 mb-12 uppercase text-sm md:text-base tracking-widest font-mono max-w-lg mx-auto leading-relaxed reveal" style={{ transitionDelay: "100ms" }}>
          Únete a la comunidad de alto rendimiento. Tu transformación comienza con un solo paso.
        </p>
        
        <a href="#contacto" className="block w-full max-w-md mx-auto reveal" style={{ transitionDelay: "200ms" }}>
          <button className="bg-white w-full py-6 md:py-8 px-8 text-black font-black uppercase tracking-widest active:scale-95 transition-all hover:bg-primary hover:text-white group text-lg">
            Agenda tu Visita
            <span className="block h-1 w-0 bg-black group-hover:w-full transition-all duration-300 mt-2 mx-auto max-w-[200px] group-hover:bg-white"></span>
          </button>
        </a>
      </div>
    </section>
  );
}
