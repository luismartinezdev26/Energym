import { CheckCircle, Check } from "lucide-react";

export default function Pricing() {
  return (
    <section id="planes" className="py-24 md:py-32 px-6 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center reveal">
          <h2 className="font-display text-5xl md:text-7xl uppercase mb-6 font-black tracking-tighter">
            Elige tu<br />
            <span className="text-primary italic">Nivel</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          <div className="relative border border-white bg-white p-12 md:p-16 text-black reveal flex flex-col justify-between min-h-[500px]" style={{ transitionDelay: "100ms" }}>
            <div className="absolute top-6 right-6 bg-primary text-white px-4 py-2 text-xs font-bold uppercase tracking-widest">
              Más Popular
            </div>
            <div>
              <h3 className="font-display text-4xl md:text-5xl uppercase mb-2 font-black tracking-tighter">
                Elite
              </h3>
              <div className="flex items-baseline gap-2 mb-8 mt-6">
                <span className="text-5xl font-black">$100.000</span>
                <span className="text-black/60 font-mono text-sm">/mes</span>
              </div>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 font-medium text-sm">
                  <CheckCircle className="text-primary w-5 h-5 shrink-0" />
                  Acceso 24/7 Ilimitado
                </li>
                <li className="flex items-center gap-3 font-medium text-sm">
                  <CheckCircle className="text-primary w-5 h-5 shrink-0" />
                  Zona Funcional Completa
                </li>
                <li className="flex items-center gap-3 font-medium text-sm">
                  <CheckCircle className="text-primary w-5 h-5 shrink-0" />
                  4 Sesiones de Recuperación /mes
                </li>
                <li className="flex items-center gap-3 font-medium text-sm">
                  <CheckCircle className="text-primary w-5 h-5 shrink-0" />
                  Casillero & Lavandería
                </li>
              </ul>
            </div>
            <a href="#contacto" className="block w-full mt-8">
              <button className="w-full bg-black text-white py-5 font-bold uppercase tracking-widest hover:bg-primary hover:text-white transition-colors active:scale-[0.98]">
                Comenzar Ahora
              </button>
            </a>
          </div>

          <div className="relative border border-outline-variant/30 bg-surface-container p-12 md:p-16 text-on-background reveal flex flex-col justify-between min-h-[500px] hover:border-white/50 transition-colors" style={{ transitionDelay: "200ms" }}>
            <div>
              <h3 className="font-display text-4xl md:text-5xl uppercase mb-2 font-black tracking-tighter">
                Inicial
              </h3>
              <div className="flex items-baseline gap-2 mb-8 mt-6">
                <span className="text-5xl font-black">$50.000</span>
                <span className="text-on-surface-variant font-mono text-sm">/mes</span>
              </div>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 font-medium text-sm text-on-surface-variant">
                  <Check className="w-5 h-5 shrink-0" />
                  Acceso al Gimnasio
                </li>
                <li className="flex items-center gap-3 font-medium text-sm text-on-surface-variant">
                  <Check className="w-5 h-5 shrink-0" />
                  Zona Cardio Básica
                </li>
                <li className="flex items-center gap-3 font-medium text-sm text-on-surface-variant">
                  <Check className="w-5 h-5 shrink-0" />
                  Casillero Estándar
                </li>
              </ul>
            </div>
            <a href="#contacto" className="block w-full mt-8">
              <button className="w-full border border-white/30 py-5 font-bold uppercase tracking-widest text-white hover:bg-white hover:text-black transition-colors active:scale-[0.98]">
                Seleccionar
              </button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
