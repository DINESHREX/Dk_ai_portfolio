"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./ui/SectionHeading";
import { ExternalLink, Code2 } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Image from "next/image";

const projects = [
  {
    title: "RadiverseGPT V2",
    subtitle: "Custom GPT-Style Large Language Model",
    technologies: ["PyTorch", "Transformers", "NLP"],
    description: [
      "Built a 71.6M parameter GPT-style Language Model from scratch.",
      "Developed a custom 32K vocabulary BPE tokenizer.",
      "Trained on TinyStories, WikiText, and OpenWebText.",
      "Implemented 12 Transformer layers.",
      "Built Top-K Sampling and Temperature Scaling inference.",
    ],
    github: "https://github.com/DINESHREX",
    gradient: "from-blue-500/20 to-purple-500/20",
  },
  {
    title: "SignTalk",
    subtitle: "Real-Time Sign Language Translation System",
    technologies: ["TensorFlow", "MediaPipe", "Ollama"],
    description: [
      "CNN-LSTM gesture recognition.",
      "91% accuracy.",
      "Speech-to-Text and Text-to-Speech.",
      "Zero-shot sign recognition.",
      "NVIDIA RTX 3050 optimized.",
    ],
    github: "https://github.com/DINESHREX/signtranslator",
    gradient: "from-green-500/20 to-emerald-500/20",
  },
  {
    title: "DataCleaner Pro",
    subtitle: "Automated preprocessing platform",
    technologies: ["Flask", "React", "Tailwind CSS"],
    description: [
      "Automated preprocessing platform.",
      "Missing values detection.",
      "Outlier handling.",
      "Duplicate detection.",
      "Reduced preprocessing effort by 30%.",
    ],
    github: "https://github.com/DINESHREX/Automated_Data_Cleaner",
    gradient: "from-orange-500/20 to-red-500/20",
  },
  {
    title: "Gym Management System",
    subtitle: "Relational Database Management",
    technologies: ["MySQL", "Database Design", "SQL"],
    description: [
      "Fully normalized relational database.",
      "Managed 500+ members.",
      "Optimized stored procedures.",
      "Reduced query time by 45%.",
    ],
    github: "https://github.com/DINESHREX",
    gradient: "from-yellow-500/20 to-amber-500/20",
  },
  {
    title: "Toxic Comment Classifier",
    subtitle: "Multi-Label Text Classification",
    technologies: ["NLP", "TF-IDF", "Logistic Regression"],
    description: [
      "Multi-label toxicity detection.",
      "Six toxicity classes.",
      "86% F1 Score.",
      "Real-world Kaggle dataset.",
    ],
    github: "https://github.com/DINESHREX/Toxic-Comment-Classifier-Multi-Label-NLP-Model",
    gradient: "from-pink-500/20 to-rose-500/20",
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-24 relative w-full container mx-auto px-6 md:px-12">
      <SectionHeading title="My Projects" backgroundText="Works" />

      <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8 w-full xl:w-4/5 mx-auto">
        {projects.map((project, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            viewport={{ once: true, margin: "-50px" }}
            className="group relative bg-[#111] rounded-2xl overflow-hidden border border-white/5 hover:border-[#ffb400]/50 transition-all duration-500 shadow-lg flex flex-col"
          >
            {/* Project Image Placeholder / Header */}
            <div className={`w-full h-48 bg-gradient-to-br ${project.gradient} relative overflow-hidden flex items-center justify-center`}>
              <div className="absolute inset-0 bg-[#0b0b0b]/60 group-hover:bg-[#0b0b0b]/40 transition-colors duration-500" />
              <Code2 className="w-16 h-16 text-white/20 group-hover:text-white/40 group-hover:scale-110 transition-all duration-500 z-10" />
            </div>

            {/* Content */}
            <div className="p-6 sm:p-8 flex flex-col flex-grow">
              <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-[#ffb400] transition-colors duration-300">
                {project.title}
              </h3>
              <p className="text-[#ffb400]/80 text-sm font-semibold uppercase tracking-wider mb-4">
                {project.subtitle}
              </p>

              {/* Badges */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.technologies.map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-medium text-gray-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Description */}
              <ul className="text-gray-400 text-sm sm:text-base space-y-2 list-none mb-8 flex-grow">
                {project.description.map((point, pIdx) => (
                  <li key={pIdx} className="relative pl-4 leading-relaxed font-light">
                    <span className="absolute left-0 top-2.5 w-1.5 h-1.5 bg-[#ffb400] rounded-full" />
                    {point}
                  </li>
                ))}
              </ul>

              {/* Links */}
              <div className="flex items-center gap-4 mt-auto">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-10 h-10 rounded-full bg-white/5 hover:bg-[#ffb400] text-white hover:text-black transition-colors duration-300"
                >
                  <FaGithub className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
