import { ChevronRight } from "lucide-react";

export default function Schedule() {
  const classes = [
    { time: "06:00 - 07:00", name: "HIIT: Ignite", active: true },
    { time: "08:30 - 09:30", name: "Power Yoga", active: false },
    { time: "12:00 - 13:00", name: "Cross-X Training", active: true },
    { time: "18:00 - 19:00", name: "Spin: Velocity", active: false },
  ];

  return (
    <section className="py-24 md:py-32 px-6 bg-background">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="reveal">
          <h2 className="font-display text-5xl md:text-7xl uppercase mb-6 font-black tracking-tighter leading-[0.9]">
            Horario de<br />
            <span className="text-primary">Clases</span>
          </h2>
          <p className="text-on-surface-variant text-lg md:text-xl max-w-md leading-relaxed">
            Alta intensidad, máxima energía. Encuentra el momento perfecto para desafiar tus límites.
          </p>
        </div>

        <div className="reveal">
          <div className="space-y-4">
            {classes.map((cls, index) => (
              <div
                key={index}
                className={`flex justify-between items-center p-6 md:p-8 border-l-4 bg-surface-container hover:bg-surface-container-high transition-colors group cursor-pointer ${
                  cls.active ? "border-primary" : "border-outline-variant/30"
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-8">
                  <p
                    className={`font-mono text-sm font-bold tracking-widest uppercase ${
                      cls.active ? "text-primary" : "text-on-surface-variant"
                    }`}
                  >
                    {cls.time}
                  </p>
                  <h5 className="font-display text-xl md:text-2xl uppercase font-bold tracking-tight group-hover:translate-x-2 transition-transform">
                    {cls.name}
                  </h5>
                </div>
                <ChevronRight className={`w-6 h-6 transition-colors ${
                  cls.active ? "text-primary" : "text-on-surface-variant group-hover:text-white"
                }`} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
