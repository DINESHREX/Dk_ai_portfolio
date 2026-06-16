"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./ui/SectionHeading";
import { Mail, MapPin, Send, Database } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Button } from "./ui/Button";

const contactInfo = [
  { icon: Mail, label: "Email", value: "dineshselvakumar0312@gmail.com", href: "mailto:dineshselvakumar0312@gmail.com" },
  { icon: MapPin, label: "Location", value: "Chennai, India", href: null },
  { icon: FaLinkedin, label: "LinkedIn", value: "linkedin.com/in/dinesh1203", href: "https://linkedin.com/in/dinesh1203" },
  { icon: FaGithub, label: "GitHub", value: "github.com/DINESHREX", href: "https://github.com/DINESHREX" },
  { icon: Database, label: "Kaggle", value: "kaggle.com/dinesh1220040380", href: "https://kaggle.com/dinesh1220040380" },
];

export function Contact() {
  return (
    <section id="contact" className="py-24 relative w-full container mx-auto px-6 md:px-12">
      <SectionHeading title="Get In Touch" backgroundText="Contact" />

      <div className="mt-16 grid grid-cols-1 lg:grid-cols-5 gap-12 w-full xl:w-4/5 mx-auto">
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="lg:col-span-2 space-y-8"
        >
          <h3 className="text-2xl font-bold text-white mb-6">Don't be shy !</h3>
          <p className="text-gray-400 leading-relaxed font-light mb-8">
            Feel free to get in touch with me. I am always open to discussing new projects, creative ideas or opportunities to be part of your visions.
          </p>

          <div className="space-y-6">
            {contactInfo.map((info, idx) => (
              <div key={idx} className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#111] flex items-center justify-center flex-shrink-0 border border-white/5">
                  <info.icon className="w-5 h-5 text-[#ffb400]" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold">{info.label}</p>
                  {info.href ? (
                    <a href={info.href} target="_blank" rel="noopener noreferrer" className="text-white hover:text-[#ffb400] transition-colors font-medium text-sm sm:text-base break-all">
                      {info.value}
                    </a>
                  ) : (
                    <p className="text-white font-medium text-sm sm:text-base">{info.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="lg:col-span-3"
        >
          <form className="bg-[#111] p-8 md:p-10 rounded-3xl border border-white/5 space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full bg-[#1a1a1a] border border-white/10 rounded-full px-6 py-4 text-white focus:outline-none focus:border-[#ffb400] transition-colors font-light"
                  required
                />
              </div>
              <div className="space-y-2">
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full bg-[#1a1a1a] border border-white/10 rounded-full px-6 py-4 text-white focus:outline-none focus:border-[#ffb400] transition-colors font-light"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <input
                type="text"
                placeholder="Subject"
                className="w-full bg-[#1a1a1a] border border-white/10 rounded-full px-6 py-4 text-white focus:outline-none focus:border-[#ffb400] transition-colors font-light"
                required
              />
            </div>
            <div className="space-y-2">
              <textarea
                placeholder="Your Message"
                rows={6}
                className="w-full bg-[#1a1a1a] border border-white/10 rounded-3xl px-6 py-4 text-white focus:outline-none focus:border-[#ffb400] transition-colors font-light resize-none"
                required
              ></textarea>
            </div>
            <Button type="submit" size="lg" className="w-full sm:w-auto gap-2">
              Send Message
              <Send className="w-5 h-5" />
            </Button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
