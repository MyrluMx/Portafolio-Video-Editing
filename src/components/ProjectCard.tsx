"use client";

import { motion } from "framer-motion";
import { useRef, useState } from "react";

interface ProjectCardProps {
  title: string;
  category: string;
  videoUrl: string;
  className?: string;
  isHovered: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
}

export const ProjectCard = ({
  title,
  category,
  videoUrl,
  className = "",
  isHovered,
  onHoverStart,
  onHoverEnd,
}: ProjectCardProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleMouseEnter = () => {
    onHoverStart();
    if (videoRef.current) {
      videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    onHoverEnd();
    if (videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  return (
    <motion.div
      className={`relative overflow-hidden rounded-3xl cursor-pointer group ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      layout
      transition={{ duration: 0.4, ease: "easeOut" }}
      animate={{
        scale: isHovered ? 1.02 : 1,
      }}
    >
      {/* Fallback Background */}
      <div className="absolute inset-0 bg-neutral-900 transition-colors duration-500" />

      {/* Video Element - Prevents black screen by rendering the first frame */}
      <video
        ref={videoRef}
        src={`${videoUrl}#t=0.001`}
        loop
        muted
        playsInline
        preload="metadata"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />

      {/* Gradient Overlay for Text Readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

      {/* Content */}
      <div className="absolute bottom-0 left-0 w-full p-8 flex flex-col justify-end">
        <motion.p
          className="text-white/70 text-sm font-medium tracking-wider uppercase mb-2"
          initial={{ opacity: 0.8, y: 10 }}
          animate={{ opacity: isHovered ? 1 : 0.8, y: isHovered ? 0 : 5 }}
          transition={{ duration: 0.3 }}
        >
          {category}
        </motion.p>
        <motion.h3
          className="text-white text-3xl md:text-4xl font-bold"
          initial={{ opacity: 0.9, y: 10 }}
          animate={{ opacity: 1, y: isHovered ? 0 : 5 }}
          transition={{ duration: 0.3, delay: 0.05 }}
        >
          {title}
        </motion.h3>
      </div>
    </motion.div>
  );
};
