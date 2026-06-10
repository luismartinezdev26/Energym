import Image from "next/image";

export default function Gallery() {
  const facilities = [
    {
      src: "/images/iron-room.jpg",
      title: "Sala de Hierro",
    },
    {
      src: "/images/endurance-lab.jpg",
      title: "Resistencia",
    },
    {
      src: "/images/functional-zone.jpg",
      title: "Zona Funcional",
    },
  ];

  return (
    <section className="py-24 md:py-32 bg-black overflow-hidden">
      <div className="px-6 mb-16 max-w-7xl mx-auto reveal">
        <h2 className="font-display text-5xl md:text-7xl uppercase mb-6 font-black tracking-tighter">
          La<br />
          <span className="text-white/40">Instalación</span>
        </h2>
        <p className="text-on-surface-variant text-lg md:text-xl max-w-md leading-relaxed">
          Diseñada para resultados de alto rendimiento. Un espacio que inspira disciplina.
        </p>
      </div>
      
      <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 px-6 md:px-12 no-scrollbar pb-12 w-full">
        {facilities.map((item, index) => (
          <div
            key={index}
            className="snap-center shrink-0 w-[85vw] md:w-[60vw] max-w-2xl aspect-[4/3] relative group overflow-hidden bg-surface-container border border-outline-variant/20"
          >
            <Image
              src={item.src}
              alt={item.title}
              fill
              className="object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000 ease-out grayscale group-hover:grayscale-0"
              sizes="80vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full transform group-hover:translate-y-[-10px] transition-transform duration-500">
              <h4 className="font-display text-3xl md:text-4xl font-black uppercase tracking-tighter text-white">
                {item.title}
              </h4>
              <div className="h-1 w-12 bg-primary mt-4 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 delay-100"></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
