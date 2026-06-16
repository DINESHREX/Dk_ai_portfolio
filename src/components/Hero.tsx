"use client";

import { motion } from "framer-motion";
import { Button } from "./ui/Button";
import { NeuralBackground } from "./ui/NeuralBackground";
import { StatCard } from "./ui/StatCard";
import { AnimatedRole } from "./ui/AnimatedRole";
import { BrainCircuit, Cpu, Briefcase, Folders } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Mail, Database } from "lucide-react";

const stats = [
  { value: 71.6, suffix: "M+", label: "GPT Parameters", icon: BrainCircuit },
  { value: 91, suffix: "%", label: "Model Accuracy", icon: Cpu },
  { value: 5, suffix: "+", label: "Projects", icon: Folders },
  { value: 2, suffix: "", label: "Internships", icon: Briefcase },
];

const socials = [
  { icon: FaLinkedin, href: "https://linkedin.com/in/dinesh1203", label: "LinkedIn" },
  { icon: FaGithub, href: "https://github.com/DINESHREX", label: "GitHub" },
  { icon: Database, href: "https://kaggle.com/dinesh1220040380", label: "Kaggle" },
  { icon: Mail, href: "mailto:dineshselvakumar0312@gmail.com", label: "Email" },
];

export function Hero() {
  return (
    <section id="hero" className="min-h-screen relative flex items-start justify-center overflow-hidden w-full pt-[120px] lg:pt-[140px] pb-20">
      {/* Backgrounds */}
      <div className="absolute inset-0 bg-[#0b0b0b] -z-30" />
      <NeuralBackground />
      <div className="absolute top-[30%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle,_rgba(255,180,0,0.06)_0%,_rgba(0,0,0,0)_60%)] -z-20 pointer-events-none blur-3xl" />

      <div className="container mx-auto px-6 md:px-12 h-full flex flex-col items-center z-10 w-full text-center relative">

        {/* HI THERE Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-8"
        >
          <span className="inline-block py-2 px-6 rounded-full bg-[#111]/60 backdrop-blur-md border border-white/10 text-[#ffb400] text-[10px] md:text-xs font-bold tracking-widest uppercase shadow-sm">
            Hi There! 👋
          </span>
        </motion.div>

        {/* SINGLE LINE NAME */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.98, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="text-4xl sm:text-6xl md:text-[5rem] lg:text-[6rem] xl:text-[7rem] font-black uppercase leading-none tracking-tighter mb-4 drop-shadow-2xl whitespace-nowrap w-full"
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-100 to-gray-500">
            Dinesh Kumar
          </span>
        </motion.h1>

        {/* ROLE */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mb-3 w-full flex justify-center"
        >
          <AnimatedRole />
        </motion.div>

        {/* TECH SPECIALIZATION */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-10"
        >
          <h3 className="text-[#ffb400] text-xs sm:text-sm md:text-base font-semibold tracking-widest uppercase">
            Generative AI <span className="mx-2 opacity-40">•</span> NLP <span className="mx-2 opacity-40">•</span> Computer Vision <span className="mx-2 opacity-40">•</span> Deep Learning
          </h3>
        </motion.div>

        {/* DESCRIPTION */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-gray-400 leading-relaxed text-sm sm:text-base md:text-lg font-light max-w-[800px] mx-auto mb-14"
        >
          Building intelligent systems, custom LLMs, and AI-powered applications that solve real-world problems.
          Experienced in Machine Learning, Deep Learning, NLP, Computer Vision, Backend Development, and Generative AI.
          <br /><br className="hidden md:block" />
          Built a <span className="text-white font-medium">71.6M parameter GPT-style Language Model</span> from scratch, developed a real-time sign language translation system achieving <span className="text-white font-medium">91% accuracy</span>, and engineered scalable AI-powered applications.
        </motion.p>

        {/* BUTTONS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12 relative z-20 w-full"
        >
          <Button size="lg" className="w-full sm:w-auto shadow-[0_0_25px_rgba(255,180,0,0.15)] text-sm md:text-base px-10 md:px-12 h-14 hover:scale-105 transition-transform duration-300">
            Download Resume
          </Button>
          <Button size="lg" variant="outline" className="w-full sm:w-auto text-sm md:text-base px-10 md:px-12 h-14 hover:scale-105 transition-transform duration-300" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
            Contact Me
          </Button>
        </motion.div>

        {/* SOCIAL PILLS */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 relative z-20 mb-16"
        >
          {socials.map((social, idx) => (
            <a
              key={idx}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 sm:gap-3 px-4 sm:px-5 py-2.5 rounded-full bg-[#111]/40 backdrop-blur-sm border border-white/5 hover:border-[#ffb400]/30 hover:bg-[#ffb400]/10 hover:shadow-[0_0_20px_rgba(255,180,0,0.1)] transition-all duration-300 group"
            >
              <social.icon className="w-4 h-4 text-gray-500 group-hover:text-[#ffb400] transition-colors" />
              <span className="text-[10px] sm:text-xs font-bold text-gray-400 group-hover:text-white transition-colors tracking-widest uppercase">
                {social.label}
              </span>
            </a>
          ))}
        </motion.div>

        {/* STAT CARDS */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 w-full max-w-[1000px]"
        >
          {stats.map((stat, idx) => (
            <StatCard key={idx} {...stat} delay={1.6 + idx * 0.1} />
          ))}
        </motion.div>

      </div>
    </section>
  );
}
