import { ChevronDown } from "lucide-react";

export default function FAQ() {
  const faqs = [
    {
      question: "Acceso a la Membresía",
      answer:
        "Todas las membresías incluyen acceso global a nuestras instalaciones, evaluación biométrica inicial y casillero digital de entrenamiento. Tu progreso es nuestra métrica.",
    },
    {
      question: "Horario de Atención",
      answer:
        "Los miembros Elite disfrutan de acceso autónomo 24/7 con sistema biométrico. El horario estándar con asistencia de personal es de 05:00 a 22:00 todos los días.",
    },
    {
      question: "Periodo de Prueba",
      answer:
        "Ofrecemos un pase de 3 días Elite para postulantes calificados. Queremos que sientas la diferencia antes de comprometer tu rendimiento.",
    },
  ];

  return (
    <section className="py-24 md:py-32 px-6 bg-background">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="reveal">
          <h2 className="font-display text-5xl md:text-7xl uppercase mb-8 font-black tracking-tighter leading-[0.9]">
            Preguntas<br />
            <span className="text-white/40">Frecuentes</span>
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details
              key={index}
              className="group bg-surface-container border border-outline-variant/20 reveal hover:border-primary/50 transition-colors"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <summary className="flex justify-between items-center p-6 md:p-8 cursor-pointer list-none group-open:bg-surface-container-high transition-colors">
                <span className="font-display text-xl uppercase font-bold tracking-tight group-hover:text-primary transition-colors">
                  {faq.question}
                </span>
                <ChevronDown className="text-on-surface-variant group-open:rotate-180 group-open:text-primary transition-all w-6 h-6 shrink-0 ml-4" />
              </summary>
              <div className="px-6 md:px-8 pb-6 md:pb-8 text-on-surface-variant text-sm md:text-base leading-relaxed border-t border-outline-variant/20 mt-2 pt-6">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
