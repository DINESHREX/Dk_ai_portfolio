"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./ui/SectionHeading";
import { GraduationCap, Award } from "lucide-react";

export function Education() {
  return (
    <section id="education" className="py-24 relative w-full container mx-auto px-6 md:px-12">
      <SectionHeading title="Education & Certifications" backgroundText="Degrees" />

      <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12 w-full xl:w-4/5 mx-auto">
        {/* Education */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="flex items-center gap-4 mb-8">
            <GraduationCap className="w-8 h-8 text-[#ffb400]" />
            <h3 className="text-2xl font-bold text-white">Education</h3>
          </div>

          <div className="bg-[#111] p-8 rounded-2xl border border-white/5 relative group hover:border-[#ffb400]/30 transition-colors duration-300">
             <div className="absolute top-0 left-0 w-2 h-full bg-[#ffb400] rounded-l-2xl transition-all duration-300 group-hover:w-3" />
             <h4 className="text-xl font-bold text-white mb-2">B.Tech Computer Science and Engineering</h4>
             <p className="text-[#ffb400] font-semibold mb-4 text-sm md:text-base">Dr. M.G.R Educational and Research Institute</p>
             <div className="space-y-2 text-gray-400 font-light">
               <p><span className="text-gray-300 font-medium">CGPA:</span> 7.67/10</p>
               <p><span className="text-gray-300 font-medium">Expected Graduation:</span> May 2026</p>
             </div>
          </div>
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="flex items-center gap-4 mb-8">
            <Award className="w-8 h-8 text-[#ffb400]" />
            <h3 className="text-2xl font-bold text-white">Certifications</h3>
          </div>

          <div className="space-y-6">
            {[
              "AWS Data Science Certification",
              "SQL (Basic) Certification - HackerRank",
              "Introduction to IoT and Digital Transformation - Cisco"
            ].map((cert, idx) => (
              <div key={idx} className="bg-[#111] p-6 rounded-2xl border border-white/5 relative group hover:border-[#ffb400]/30 transition-colors duration-300 flex items-center gap-5">
                 <div className="w-12 h-12 rounded-full bg-[#ffb400]/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:bg-[#ffb400] transition-all duration-300">
                    <Award className="w-6 h-6 text-[#ffb400] group-hover:text-black transition-colors duration-300" />
                 </div>
                 <h4 className="text-white font-medium text-lg">{cert}</h4>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
