import { Zap, Gauge, Timer, Flower2 } from "lucide-react";

export default function Goals() {
  return (
    <section className="py-24 md:py-32 px-6 bg-black relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background/10 to-background/50 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center reveal">
          <h2 className="font-display text-5xl md:text-7xl uppercase mb-6 font-black tracking-tighter">
            Tu<br />
            <span className="text-white/40">Objetivo</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="aspect-square bg-surface-container border border-outline-variant/20 p-8 flex flex-col justify-end reveal hover:border-primary hover:bg-surface-container-high transition-all group cursor-pointer" style={{ transitionDelay: "0ms" }}>
            <Zap className="text-primary w-10 h-10 mb-6 group-hover:scale-110 transition-transform origin-left" />
            <h6 className="font-display text-2xl font-bold uppercase tracking-tight mb-2">
              Ganancia<br />Muscular
            </h6>
            <div className="h-1 w-full bg-outline-variant/20 mt-4">
              <div className="h-full bg-primary w-0 group-hover:w-full transition-all duration-700"></div>
            </div>
          </div>
          
          <div className="aspect-square bg-surface-container border border-outline-variant/20 p-8 flex flex-col justify-end reveal hover:border-primary hover:bg-surface-container-high transition-all group cursor-pointer" style={{ transitionDelay: "100ms" }}>
            <Gauge className="text-primary w-10 h-10 mb-6 group-hover:scale-110 transition-transform origin-left" />
            <h6 className="font-display text-2xl font-bold uppercase tracking-tight mb-2">
              Pérdida de<br />Peso
            </h6>
            <div className="h-1 w-full bg-outline-variant/20 mt-4">
              <div className="h-full bg-primary w-0 group-hover:w-full transition-all duration-700 delay-100"></div>
            </div>
          </div>
          
          <div className="aspect-square bg-surface-container border border-outline-variant/20 p-8 flex flex-col justify-end reveal hover:border-primary hover:bg-surface-container-high transition-all group cursor-pointer" style={{ transitionDelay: "200ms" }}>
            <Timer className="text-primary w-10 h-10 mb-6 group-hover:scale-110 transition-transform origin-left" />
            <h6 className="font-display text-2xl font-bold uppercase tracking-tight mb-2">
              Resistencia<br />Pura
            </h6>
            <div className="h-1 w-full bg-outline-variant/20 mt-4">
              <div className="h-full bg-primary w-0 group-hover:w-full transition-all duration-700 delay-200"></div>
            </div>
          </div>
          
          <div className="aspect-square bg-surface-container border border-outline-variant/20 p-8 flex flex-col justify-end reveal hover:border-primary hover:bg-surface-container-high transition-all group cursor-pointer" style={{ transitionDelay: "300ms" }}>
            <Flower2 className="text-primary w-10 h-10 mb-6 group-hover:scale-110 transition-transform origin-left" />
            <h6 className="font-display text-2xl font-bold uppercase tracking-tight mb-2">
              Bienestar<br />Total
            </h6>
            <div className="h-1 w-full bg-outline-variant/20 mt-4">
              <div className="h-full bg-primary w-0 group-hover:w-full transition-all duration-700 delay-300"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
