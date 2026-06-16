"use client";

import { motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect } from "react";

const techStack = [
  "Python", "PyTorch", "TensorFlow", "Transformers", "LLMs",
  "NLP", "Computer Vision", "Flask", "SQL", "MongoDB", "Git"
];

export function AICore() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set((e.clientX / window.innerWidth) * 2 - 1);
      mouseY.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const rotateX = useTransform(mouseY, [-1, 1], [15, -15]);
  const rotateY = useTransform(mouseX, [-1, 1], [-15, 15]);

  return (
    <div className="relative w-full aspect-square max-w-[600px] flex items-center justify-center" style={{ perspective: "1000px" }}>
      <motion.div
        style={{ rotateX, rotateY }}
        className="relative w-full h-full flex items-center justify-center transform-style-3d transition-transform duration-75"
      >
        {/* Glowing Nucleus */}
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.6, 0.9, 0.6] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute w-32 h-32 bg-[#ffb400] rounded-full blur-[50px] z-0"
        />
        <div className="absolute w-20 h-20 bg-gradient-to-br from-[#ffb400] to-[#ffd54f] rounded-full shadow-[0_0_60px_rgba(255,180,0,0.8)] z-10 overflow-hidden">
           <div className="absolute inset-0 bg-black/20 mix-blend-overlay" />
           {/* Internal core details */}
           <div className="absolute inset-2 border-2 border-white/40 rounded-full border-dashed animate-spin-slow" />
        </div>

        {/* Orbiting Rings */}
        {[1, 2, 3].map((ring) => (
          <motion.div
            key={`ring-${ring}`}
            animate={{ rotateZ: [0, 360] }}
            transition={{
              rotateZ: { duration: 20 + ring * 10, repeat: Infinity, ease: "linear", repeatType: "loop" },
            }}
            className="absolute w-full h-full rounded-full border border-[#ffb400]/20 pointer-events-none"
            style={{
              width: `${40 + ring * 20}%`,
              height: `${40 + ring * 20}%`,
              transform: `rotateX(60deg) rotateY(${ring * 30}deg)`,
              transformStyle: "preserve-3d"
            }}
          >
             <div className="absolute top-0 left-1/2 w-2 h-2 bg-[#ffb400] rounded-full shadow-[0_0_10px_#ffb400] transform -translate-x-1/2 -translate-y-1/2" />
          </motion.div>
        ))}

        {/* Floating Particles */}
        {Array.from({ length: 30 }).map((_, i) => {
          const randomRadius = 100 + Math.random() * 150;
          const randomAngle = Math.random() * Math.PI * 2;
          const startX = Math.cos(randomAngle) * randomRadius;
          const startY = Math.sin(randomAngle) * randomRadius;

          return (
            <motion.div
              key={`particle-${i}`}
              animate={{
                x: [startX, startX + (Math.random() * 40 - 20)],
                y: [startY, startY + (Math.random() * 40 - 20)],
                opacity: [0, 0.8, 0],
                scale: [0, 1, 0]
              }}
              transition={{
                duration: 2 + Math.random() * 3,
                repeat: Infinity,
                ease: "easeInOut",
                delay: Math.random() * 2,
              }}
              className="absolute w-1.5 h-1.5 bg-[#ffd54f] rounded-full blur-[1px] z-0 pointer-events-none"
            />
          );
        })}

        {/* Orbiting Tech Stack Chips */}
        {techStack.map((tech, idx) => {
          const radius = 160 + (idx % 3) * 45; // Staggered radii
          const duration = 25 + (idx % 4) * 10;
          const delay = -Math.random() * duration; // Random start point
          const reverse = idx % 2 === 0 ? 1 : -1;

          return (
            <motion.div
              key={tech}
              animate={{ rotate: 360 * reverse }}
              transition={{ duration, repeat: Infinity, ease: "linear" }}
              className="absolute pointer-events-none flex items-center justify-center z-20"
              style={{ width: radius * 2, height: radius * 2 }}
            >
              <motion.div
                animate={{ rotate: -360 * reverse }}
                transition={{ duration, repeat: Infinity, ease: "linear" }}
                className="absolute px-4 py-2 bg-black/40 backdrop-blur-md border border-white/10 rounded-full shadow-[0_0_15px_rgba(255,180,0,0.05)] text-white/90 text-xs font-bold tracking-wider pointer-events-auto hover:text-[#0b0b0b] hover:bg-[#ffb400] hover:border-[#ffb400] hover:shadow-[0_0_25px_rgba(255,180,0,0.5)] transition-all cursor-default overflow-hidden group"
                style={{ left: "0%", top: "50%", transform: "translate(-50%, -50%)" }}
              >
                {tech}
                {/* Glass shine effect */}
                <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-shimmer" />
              </motion.div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
