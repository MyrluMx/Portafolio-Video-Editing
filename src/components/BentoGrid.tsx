"use client";

import { useState } from "react";
import { ProjectCard } from "./ProjectCard";
import { motion } from "framer-motion";

const projects = [
  {
    id: "1",
    title: "Edición de Impacto",
    category: "Retención y Dinamismo",
    videoUrl: "/videos/Edición de Impacto.mp4",
  },
  {
    id: "2",
    title: "Motion Graphics",
    category: "Animación & VFX",
    videoUrl: "/videos/Motion Grapichs.mp4",
  },
  {
    id: "3",
    title: "Reels Virales",
    category: "Formato Corto / Vertical",
    videoUrl: "/videos/Reels Virales.mp4",
  },
  {
    id: "4",
    title: "Edición Comercial",
    category: "Spots y Promocionales",
    videoUrl: "/videos/Reels Formato Corto(1).mp4",
  },
];

export const BentoGrid = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section id="proyectos" className="w-full max-w-7xl mx-auto px-6 py-32 scroll-mt-20">
      <div className="mb-20 text-center md:text-left">
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">Proyectos Destacados</h2>
        <p className="text-gray-400 text-xl max-w-2xl mx-auto md:mx-0">
          Una exhibición de diversas narrativas visuales, diseñadas para maximizar la retención y el impacto estético.
        </p>
      </div>

      <motion.div 
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {projects.map((project) => {
          const isHovered = hoveredId === project.id;
          const isDimmed = hoveredId !== null && hoveredId !== project.id;

          return (
            <div
              key={project.id}
              className={`aspect-[9/16] w-full rounded-3xl overflow-hidden transition-all duration-500 will-change-transform ${
                isDimmed ? "opacity-30 blur-[4px] scale-[0.98]" : "opacity-100 blur-0 scale-100"
              }`}
              style={{ zIndex: isHovered ? 10 : 1 }}
            >
              <ProjectCard
                title={project.title}
                category={project.category}
                videoUrl={project.videoUrl}
                className="w-full h-full"
                isHovered={isHovered}
                onHoverStart={() => setHoveredId(project.id)}
                onHoverEnd={() => setHoveredId(null)}
              />
            </div>
          );
        })}
      </motion.div>
    </section>
  );
};
