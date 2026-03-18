"use client";

import { motion } from "framer-motion";

export const Hero = () => {
  return (
    <section className="relative min-h-screen w-full overflow-hidden flex items-center justify-center bg-[#050505] pt-28 pb-16">
      {/* Optional subtle ambient glow in the background to separate the dark aesthetic */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-purple-900/10 blur-[120px] rounded-full pointer-events-none z-0" />

      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center justify-between gap-16">
        
        {/* Left Column: Text Content */}
        <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left">
          <motion.h1 
            className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 leading-[1.1]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            Eleva tu <br />
            <span className="text-white drop-shadow-lg">Narrativa Visual</span>
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-gray-400 mb-10 max-w-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            Servicios premium de edición de video diseñados para cautivar, retener e inspirar. Nos enfocamos en transformar cada segundo en impacto puro.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          >
            <motion.a
              href="#proyectos"
              className="w-full sm:w-auto text-center bg-white text-black px-8 py-4 rounded-full font-bold transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.15)] hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Ver Proyectos
            </motion.a>
            <motion.a
              href="https://wa.me/5217335934989?text=Hola!%20Me%20interesa%20iniciar%20un%20proyecto%20contigo."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto text-center glass glass-hover px-8 py-4 rounded-full font-medium text-white transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contactar
            </motion.a>
          </motion.div>
        </div>

        {/* Right Column: iPhone Silhouette */}
        <motion.div 
          className="flex-1 flex justify-center lg:justify-end relative w-full"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
        >
          {/* Ambient Glow behind phone */}
          <div className="absolute top-1/2 left-1/2 lg:left-[auto] lg:right-10 -translate-x-1/2 lg:-translate-x-0 -translate-y-1/2 w-72 h-72 bg-indigo-500/20 blur-[100px] rounded-full pointer-events-none z-0"></div>

          {/* iPhone 17 Frame / Dynamic Island Design */}
          <div className="relative w-[300px] sm:w-[320px] h-[600px] sm:h-[650px] bg-black rounded-[50px] border-[12px] border-neutral-900 shadow-2xl overflow-hidden flex-shrink-0 z-10 ring-1 ring-white/10">
            
            {/* Dynamic Island (Notch area) */}
            <div className="absolute top-3 left-1/2 -translate-x-1/2 w-[110px] h-[34px] bg-black rounded-full z-20 flex items-center justify-between px-2">
               {/* Left sensor hole */}
               <div className="w-3 h-3 rounded-full bg-neutral-800/80"></div>
               {/* Right Camera lens */}
               <div className="w-4 h-4 rounded-full bg-blue-900/30 border border-white/5 relative overflow-hidden">
                 <div className="absolute top-0.5 right-0.5 w-1 h-1 bg-white/40 rounded-full blur-[0.5px]"></div>
               </div>
            </div>

            {/* Phone Screen / Video Placement */}
            <video
              src="/videos/Video Publicitario Portafolio.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover z-10"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
};
