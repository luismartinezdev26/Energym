import { MapPin, Clock, Phone, Map } from "lucide-react";
import Image from "next/image";

export default function Contact() {
  return (
    <section id="contacto" className="py-24 md:py-32 px-6 bg-black border-t border-outline-variant/20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center reveal">
          <h2 className="font-display text-5xl md:text-7xl uppercase mb-6 font-black tracking-tighter">
            Agenda tu<br />
            <span className="text-primary italic">Visita</span>
          </h2>
          <p className="text-on-surface-variant text-lg md:text-xl max-w-lg mx-auto leading-relaxed">
            Completa el formulario y nuestro equipo te contactará para coordinar tu experiencia elite.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <div className="reveal">
            <div className="space-y-12 mb-16">
              <div className="flex gap-6 group cursor-pointer hover:translate-x-2 transition-transform">
                <div className="shrink-0 w-16 h-16 bg-surface-container border border-outline-variant/20 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-colors">
                  <MapPin className="text-primary w-6 h-6 group-hover:text-black transition-colors" />
                </div>
                <div>
                  <h4 className="font-display text-xl uppercase mb-2 font-bold tracking-tight group-hover:text-primary transition-colors">Ubicación</h4>
                  <p className="text-on-surface-variant text-base leading-relaxed">
                    Calle 80 #15-20, Zona Premium
                    <br />
                    San Carlos, Córdoba
                  </p>
                </div>
              </div>
              
              <div className="flex gap-6 group cursor-pointer hover:translate-x-2 transition-transform">
                <div className="shrink-0 w-16 h-16 bg-surface-container border border-outline-variant/20 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-colors">
                  <Clock className="text-primary w-6 h-6 group-hover:text-black transition-colors" />
                </div>
                <div>
                  <h4 className="font-display text-xl uppercase mb-2 font-bold tracking-tight group-hover:text-primary transition-colors">Horario</h4>
                  <p className="text-on-surface-variant text-base leading-relaxed">
                    Abierto 24 Horas (Elite)
                    <br />
                    Atención: 05:00 - 22:00
                  </p>
                </div>
              </div>
              
              <div className="flex gap-6 group cursor-pointer hover:translate-x-2 transition-transform">
                <div className="shrink-0 w-16 h-16 bg-surface-container border border-outline-variant/20 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-colors">
                  <Phone className="text-primary w-6 h-6 group-hover:text-black transition-colors" />
                </div>
                <div>
                  <h4 className="font-display text-xl uppercase mb-2 font-bold tracking-tight group-hover:text-primary transition-colors">Contacto</h4>
                  <p className="text-on-surface-variant text-base leading-relaxed">
                    +57 300 123 4567
                  </p>
                </div>
              </div>
            </div>

            <div className="relative aspect-video w-full border border-outline-variant/20 bg-surface-container p-1 overflow-hidden group">
              <Image
                src="/images/iron-room.jpg"
                alt="Mapa ubicación"
                fill
                className="object-cover opacity-20 grayscale group-hover:scale-105 transition-transform duration-1000"
                sizes="100%"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-background/80 backdrop-blur-sm">
                <div className="text-center space-y-6">
                  <div className="w-20 h-20 mx-auto bg-primary/10 rounded-full flex items-center justify-center border border-primary/30 animate-pulse">
                    <Map className="text-primary w-8 h-8" />
                  </div>
                  <p className="font-mono text-xs uppercase tracking-[0.3em] text-on-surface-variant">
                    San Carlos, Córdoba
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="reveal" style={{ transitionDelay: "100ms" }}>
            <form 
              className="bg-surface-container border border-outline-variant/20 p-8 md:p-12 space-y-8"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="space-y-2">
                <label htmlFor="name" className="text-xs font-mono text-on-surface-variant uppercase tracking-widest">Nombre Completo</label>
                <input
                  id="name"
                  className="w-full bg-background border border-outline-variant/30 px-6 py-4 text-sm focus:border-primary focus:ring-0 outline-none transition-colors"
                  type="text"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="email" className="text-xs font-mono text-on-surface-variant uppercase tracking-widest">Correo Electrónico</label>
                <input
                  id="email"
                  className="w-full bg-background border border-outline-variant/30 px-6 py-4 text-sm focus:border-primary focus:ring-0 outline-none transition-colors"
                  type="email"
                  required
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="phone" className="text-xs font-mono text-on-surface-variant uppercase tracking-widest">Teléfono (Opcional)</label>
                <input
                  id="phone"
                  className="w-full bg-background border border-outline-variant/30 px-6 py-4 text-sm focus:border-primary focus:ring-0 outline-none transition-colors"
                  type="tel"
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="text-xs font-mono text-on-surface-variant uppercase tracking-widest">Consulta</label>
                <textarea
                  id="message"
                  className="w-full bg-background border border-outline-variant/30 px-6 py-4 text-sm focus:border-primary focus:ring-0 outline-none transition-colors resize-none"
                  rows={4}
                  placeholder="¿Qué te gustaría saber?"
                  required
                ></textarea>
              </div>
              
              <button className="w-full bg-white text-black py-5 font-black uppercase tracking-widest hover:bg-primary hover:text-white transition-colors active:scale-[0.98]">
                Enviar Solicitud
              </button>
              
              <p className="text-xs text-on-surface-variant/50 text-center font-mono">
                Responderemos en menos de 24 horas.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
