import { Dumbbell, Activity, HeartPulse, Users, Zap } from "lucide-react";

export default function Features() {
  return (
    <section className="py-24 md:py-32 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 reveal grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
          <h2 className="font-display text-5xl md:text-7xl uppercase font-black tracking-tighter leading-[0.9]">
            Instalaciones<br />
            <span className="text-primary">Elite</span>
          </h2>
          <p className="text-on-surface-variant text-lg md:text-xl max-w-md leading-relaxed md:ml-auto">
            Diseñadas para resultados extremos. Cada detalle está pensado para tu rendimiento máximo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-outline-variant/20 reveal">
          <div className="bg-background p-12 hover:bg-surface-container transition-colors group">
            <Dumbbell className="text-primary w-12 h-12 mb-8 group-hover:scale-110 transition-transform origin-left" />
            <h3 className="font-display text-2xl uppercase mb-4 font-bold tracking-tight">
              Equipamiento Moderno
            </h3>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              Tecnología de vanguardia en fuerza y cardio de la más alta gama internacional.
            </p>
          </div>
          
          <div className="bg-background p-12 hover:bg-surface-container transition-colors group">
            <Activity className="text-primary w-12 h-12 mb-8 group-hover:scale-110 transition-transform origin-left" />
            <h3 className="font-display text-2xl uppercase mb-4 font-bold tracking-tight">
              Zona Funcional
            </h3>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              Laboratorios de rendimiento basados en movimiento humano y atletismo.
            </p>
          </div>

          <div className="bg-background p-12 hover:bg-surface-container transition-colors group">
            <HeartPulse className="text-primary w-12 h-12 mb-8 group-hover:scale-110 transition-transform origin-left" />
            <h3 className="font-display text-2xl uppercase mb-4 font-bold tracking-tight">
              Cardio Avanzado
            </h3>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              Seguimiento de resistencia de alta gama con métricas en tiempo real.
            </p>
          </div>

          <div className="bg-background p-12 hover:bg-surface-container transition-colors group">
            <Users className="text-primary w-12 h-12 mb-8 group-hover:scale-110 transition-transform origin-left" />
            <h3 className="font-display text-2xl uppercase mb-4 font-bold tracking-tight">
              Clases Exclusivas
            </h3>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              Sesiones colectivas de alta energía impartidas por expertos certificados.
            </p>
          </div>

          <div className="bg-background p-12 hover:bg-surface-container transition-colors group md:col-span-2 flex flex-col md:flex-row gap-8 items-start md:items-center">
            <Zap className="text-primary w-12 h-12 shrink-0 group-hover:scale-110 transition-transform origin-left" />
            <div>
              <h3 className="font-display text-3xl uppercase mb-4 font-bold tracking-tight">
                Coaching Pro
              </h3>
              <p className="text-on-surface-variant text-base leading-relaxed max-w-xl">
                Resultados de precisión uno a uno. Nuestros entrenadores certificados diseñan planes a medida para tus objetivos.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
