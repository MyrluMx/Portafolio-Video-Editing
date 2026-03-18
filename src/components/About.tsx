"use client";

import { motion } from "framer-motion";

export const About = () => {
  return (
    <section id="sobre-mi" className="w-full max-w-7xl mx-auto px-6 py-24 lg:py-32">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
        
        {/* Left: Image / Visual */}
        <motion.div 
          className="w-full lg:w-5/12 aspect-[4/5] relative rounded-[40px] overflow-hidden shadow-2xl ring-1 ring-white/10"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Usa el .png subido por el usuario */}
          <img 
            src="/videos/About me.png" 
            alt="Detrás de escena creando contenido" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            onError={(e) => {
              // Fallback image si no se encuentra la imagen local
              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1552168324-d612d77725e3?q=80&w=1000&auto=format&fit=crop';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80"></div>
        </motion.div>

        {/* Right: Text Content */}
        <motion.div 
          className="w-full lg:w-7/12 flex flex-col items-start"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6">
            Detrás de la <span className="text-gray-500">Lente</span>
          </h2>
          
          <div className="space-y-6 text-lg md:text-xl text-gray-400 leading-relaxed font-light">
            <p>
              Mi pasión va más allá de cortar y unir clips; se trata de <strong className="text-white font-medium">buscar la trascendencia</strong> en cada historia que cuento. 
            </p>
            <p>
              Soy un creador de contenido y viajero empedernido. Explorar el mundo alimenta mi creatividad, permitiéndome mantener una visión fresca, alineada y llena de texturas, luz y movimiento que luego inyecto de forma natural en mis ediciones.
            </p>
            <p>
              Busco trabajar con creadores y marcas que compartan esa misma frecuencia: crear con intención, escalar narrativas y dejar una huella visual auténtica e irrepetible.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <div className="glass px-6 py-3 rounded-full text-sm font-medium text-gray-300 border border-white/5 flex items-center gap-2 transition-transform hover:scale-105">
              <span>✈️</span> Pasión por Viajar
            </div>
            <div className="glass px-6 py-3 rounded-full text-sm font-medium text-gray-300 border border-white/5 flex items-center gap-2 transition-transform hover:scale-105">
              <span>🎥</span> Creación de Contenido
            </div>
            <div className="glass px-6 py-3 rounded-full text-sm font-medium text-gray-300 border border-white/5 flex items-center gap-2 transition-transform hover:scale-105">
              <span>🧘🏻‍♂️</span> Alineación Vital
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
