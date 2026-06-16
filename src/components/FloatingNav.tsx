"use client";

import { cn } from "@/lib/utils";
import { Home, User, Briefcase, Mail, Code, LayoutGrid } from "lucide-react";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const navItems = [
  { id: "hero", icon: Home, label: "Home" },
  { id: "about", icon: User, label: "About" },
  { id: "skills", icon: Code, label: "Skills" },
  { id: "experience", icon: Briefcase, label: "Experience" },
  { id: "projects", icon: LayoutGrid, label: "Projects" },
  { id: "contact", icon: Mail, label: "Contact" },
];

export function FloatingNav() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((item) => document.getElementById(item.id));
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    // Trigger once on mount
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="fixed right-4 md:right-8 top-1/2 -translate-y-1/2 z-50 flex-col gap-4 hidden md:flex">
      {navItems.map((item) => {
        const isActive = activeSection === item.id;
        return (
          <button
            key={item.id}
            onClick={() => scrollTo(item.id)}
            className={cn(
              "group relative flex items-center justify-center w-12 h-12 rounded-full transition-all duration-300",
              isActive ? "bg-[#ffb400]" : "bg-[#2a2a2a] hover:bg-[#ffb400]"
            )}
          >
            <item.icon
              className={cn(
                "w-5 h-5 transition-colors duration-300",
                isActive ? "text-[#0b0b0b]" : "text-gray-400 group-hover:text-[#0b0b0b]"
              )}
            />
            {/* Tooltip */}
            <span className="absolute right-16 bg-[#ffb400] text-[#0b0b0b] px-4 py-2 rounded-md text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap shadow-lg">
              {item.label}
              <span className="absolute -right-1.5 top-1/2 -translate-y-1/2 w-3 h-3 bg-[#ffb400] rotate-45"></span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
