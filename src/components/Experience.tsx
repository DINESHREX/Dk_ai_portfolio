"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./ui/SectionHeading";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    role: "Data Science Intern",
    company: "Bdreamz Global Solutions",
    duration: "Feb 2026 – Present",
    points: [
      "Built end-to-end machine learning models using Python, Pandas, and Scikit-Learn.",
      "Improved prediction accuracy by 12%.",
      "Performed EDA on datasets containing 10K+ records.",
      "Reduced inconsistencies by 20%.",
      "Developed classification and regression models achieving up to 85% performance.",
    ],
  },
  {
    role: "Full Stack Developer Intern (Python)",
    company: "VCODEZ Technologies",
    duration: "Jan 2025 – Mar 2025",
    points: [
      "Built AI-integrated backend systems using Flask and Django.",
      "Improved workflow efficiency by 40%.",
      "Optimized REST API response time by 30%.",
      "Built automated ETL pipelines reducing preparation time by 50%.",
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-24 relative w-full container mx-auto px-6 md:px-12">
      <SectionHeading title="My Experience" backgroundText="History" />

      <div className="mt-16 w-full lg:w-4/5 xl:w-3/4 mx-auto relative">
        {/* Vertical Line */}
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-white/10 transform md:-translate-x-1/2" />

        {experiences.map((exp, idx) => {
          const isLeft = idx % 2 === 0;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`relative flex items-center justify-between md:justify-normal w-full mb-12 last:mb-0 ${
                isLeft ? "md:flex-row-reverse" : "md:flex-row"
              }`}
            >
              {/* Icon in the middle */}
              <div className="absolute left-6 md:left-1/2 w-12 h-12 bg-[#ffb400] rounded-full transform -translate-x-1/2 flex items-center justify-center z-10 shadow-[0_0_15px_rgba(255,180,0,0.4)] border-4 border-[#0b0b0b]">
                <Briefcase className="w-5 h-5 text-[#0b0b0b]" />
              </div>

              {/* Empty space for alternating layout on desktop */}
              <div className="hidden md:block w-5/12" />

              {/* Content */}
              <div className="w-full pl-20 md:pl-0 md:w-5/12">
                <div className="bg-[#111] p-6 sm:p-8 rounded-2xl border border-white/5 hover:border-[#ffb400]/30 transition-colors duration-300 relative group shadow-lg">
                  {/* Arrow pointing to the timeline */}
                  <div
                    className={`hidden md:block absolute top-8 w-0 h-0 border-y-8 border-y-transparent ${
                      isLeft
                        ? "right-[-16px] border-l-[16px] border-l-[#111] group-hover:border-l-[#1a1a1a]"
                        : "left-[-16px] border-r-[16px] border-r-[#111] group-hover:border-r-[#1a1a1a]"
                    } transition-colors duration-300`}
                  />
                  <div className="md:hidden absolute top-8 left-[-16px] w-0 h-0 border-y-8 border-y-transparent border-r-[16px] border-r-[#111]" />

                  <span className="inline-block px-4 py-1.5 bg-white/5 text-gray-300 rounded-full text-xs font-semibold uppercase tracking-widest mb-4">
                    {exp.duration}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">
                    {exp.role}
                  </h3>
                  <h4 className="text-[#ffb400] text-sm font-semibold uppercase tracking-wider mb-5">
                    {exp.company}
                  </h4>
                  <ul className="text-gray-400 text-sm sm:text-base space-y-3 list-none">
                    {exp.points.map((point, pIdx) => (
                      <li key={pIdx} className="relative pl-5 leading-relaxed font-light">
                        <span className="absolute left-0 top-2 w-1.5 h-1.5 bg-[#ffb400] rounded-full" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
