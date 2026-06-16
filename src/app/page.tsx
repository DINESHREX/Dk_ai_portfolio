import { FloatingNav } from "@/components/FloatingNav";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Counters } from "@/components/Counters";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Education } from "@/components/Education";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <main className="relative bg-[#0b0b0b] text-[#ededed] selection:bg-[#ffb400] selection:text-[#0b0b0b]">
      <FloatingNav />
      <Hero />
      
      <div className="relative z-10 bg-[#0b0b0b]">
        <About />
        <Counters />
        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-12" />
        <Skills />
        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-12" />
        <Experience />
        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-12" />
        <Projects />
        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-12" />
        <Education />
        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-12" />
        <Contact />
      </div>
      
      <footer className="py-8 text-center border-t border-white/5 mt-10 bg-[#0b0b0b]">
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} Dinesh Kumar. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
