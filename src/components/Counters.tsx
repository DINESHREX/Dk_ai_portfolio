"use client";

import { useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const counters = [
  { label: "Projects Completed", value: 8, suffix: "+" },
  { label: "Internships", value: 2, suffix: "+" },
  { label: "Machine Learning Models", value: 15, suffix: "+" },
  { label: "Technologies Used", value: 20, suffix: "+" },
];

function Counter({ value, label, suffix }: { value: number; label: string; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 2000;
      const increment = end / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.ceil(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <div ref={ref} className="flex flex-col p-6 rounded-2xl border border-white/5 bg-[#111]/50 hover:bg-[#1a1a1a] transition-colors duration-300">
      <h3 className="text-4xl md:text-5xl font-black text-[#ffb400] mb-2 flex items-baseline">
        {count}
        <span className="text-3xl font-bold ml-1">{suffix}</span>
      </h3>
      <p className="text-gray-300 text-sm uppercase font-semibold tracking-wider flex items-center gap-4">
        <span className="w-8 h-px bg-white/20 hidden lg:block"></span>
        {label}
      </p>
    </div>
  );
}

export function Counters() {
  return (
    <section className="py-12 container mx-auto px-6 md:px-12 w-full lg:w-4/5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {counters.map((counter, idx) => (
          <Counter key={idx} {...counter} />
        ))}
      </div>
    </section>
  );
}
