import { ShieldCheck, Lock, Leaf } from "lucide-react";

export default function WhyUs() {
  return (
    <section className="py-24 md:py-32 px-6 bg-surface-container border-y border-outline-variant/20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <div className="reveal">
          <h2 className="font-display text-5xl md:text-7xl uppercase leading-[0.85] mb-8 font-black tracking-tighter">
            Estándares<br />
            <span className="text-primary italic">Inquebrantables</span>
          </h2>
          <p className="text-on-surface-variant text-lg md:text-xl leading-relaxed max-w-lg">
            No somos un gimnasio más. Somos un centro de rendimiento diseñado para quienes exigen lo máximo.
          </p>
        </div>

        <div className="space-y-12 lg:pl-12 border-l border-outline-variant/20">
          <div className="flex gap-6 reveal" style={{ transitionDelay: "50ms" }}>
            <div className="shrink-0 w-16 h-16 bg-background border border-outline-variant/30 flex items-center justify-center group hover:bg-primary hover:border-primary transition-colors">
              <ShieldCheck className="text-primary w-6 h-6 group-hover:text-black transition-colors" />
            </div>
            <div>
              <h4 className="font-display text-xl uppercase mb-3 font-bold tracking-tight">
                Ingeniería de Precisión
              </h4>
              <p className="text-on-surface-variant text-sm md:text-base leading-relaxed">
                Equipos calibrados biométricamente para máxima eficiencia y seguridad en cada movimiento.
              </p>
            </div>
          </div>
          
          <div className="flex gap-6 reveal" style={{ transitionDelay: "150ms" }}>
            <div className="shrink-0 w-16 h-16 bg-background border border-outline-variant/30 flex items-center justify-center group hover:bg-primary hover:border-primary transition-colors">
              <Lock className="text-primary w-6 h-6 group-hover:text-black transition-colors" />
            </div>
            <div>
              <h4 className="font-display text-xl uppercase mb-3 font-bold tracking-tight">
                Privacidad Elite
              </h4>
              <p className="text-on-surface-variant text-sm md:text-base leading-relaxed">
                Exclusividad total. Acceso controlado y layout diseñado para tu concentración.
              </p>
            </div>
          </div>

          <div className="flex gap-6 reveal" style={{ transitionDelay: "250ms" }}>
            <div className="shrink-0 w-16 h-16 bg-background border border-outline-variant/30 flex items-center justify-center group hover:bg-primary hover:border-primary transition-colors">
              <Leaf className="text-primary w-6 h-6 group-hover:text-black transition-colors" />
            </div>
            <div>
              <h4 className="font-display text-xl uppercase mb-3 font-bold tracking-tight">
                Recuperación Avanzada
              </h4>
              <p className="text-on-surface-variant text-sm md:text-base leading-relaxed">
                Saunas, crioterapia y sistemas de compresión para una recuperación óptima.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
