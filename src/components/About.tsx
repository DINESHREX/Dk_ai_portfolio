"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./ui/SectionHeading";

const personalInfo = [
  { label: "Name", value: "Dinesh Kumar" },
  { label: "Role", value: "AI / ML Engineer" },
  { label: "Location", value: "Chennai, India" },
  { label: "Email", value: "dineshselvakumar0312@gmail.com" },
  { label: "Education", value: "B.Tech CSE" },
  { label: "University", value: "Dr. M.G.R Educational & Research Institute" },
  { label: "CGPA", value: "7.67 / 10" },
  { label: "Graduation", value: "May 2026" },
  { label: "Languages", value: "English, Tamil" },
];

export function About() {
  return (
    <section id="about" className="py-24 relative w-full container mx-auto px-6 md:px-12">
      <SectionHeading title="About Me" backgroundText="Resume" />

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:w-4/5 mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col justify-center"
        >
          <h3 className="text-2xl font-semibold mb-6">
            Personal Infos
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
            {personalInfo.map((info, idx) => (
              <div key={idx} className="flex flex-col sm:flex-row gap-1 sm:gap-2 border-b border-white/5 pb-3">
                <span className="text-gray-400 min-w-[90px] text-sm">{info.label}:</span>
                <span className="text-white font-medium text-sm sm:text-base break-all">{info.value}</span>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <a href="mailto:dineshselvakumar0312@gmail.com">
               <button className="bg-[#ffb400] text-black px-8 py-3 rounded-full font-bold uppercase tracking-wider hover:bg-[#e6a200] transition-colors shadow-[0_0_15px_rgba(255,180,0,0.3)] text-sm">
                  Hire Me
               </button>
            </a>
          </div>
        </motion.div>

        {/* Since user wants animated counters here or as a separate section, I will put it in Counters section. Let's just have info here or add a short bio text */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col justify-center bg-[#111] p-8 rounded-2xl border border-white/5"
        >
           <h3 className="text-xl font-semibold mb-4 text-[#ffb400]">Vision & Goal</h3>
           <p className="text-gray-300 leading-relaxed font-light">
             Passionate about pushing the boundaries of what's possible with Artificial Intelligence. I focus on developing robust, scalable machine learning solutions that solve complex real-world challenges. From building large language models from scratch to creating real-time computer vision applications, my goal is to bridge the gap between advanced research and practical deployment.
           </p>
        </motion.div>
      </div>
    </section>
  );
}
