"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  value: number;
  suffix?: string;
  label: string;
  icon: LucideIcon | React.ElementType;
  delay?: number;
}

export function StatCard({ value, suffix = "", label, icon: Icon, delay = 0 }: StatCardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      const isFloat = value % 1 !== 0;
      let start = 0;
      const duration = 2000;
      const increment = value / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(start);
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  const displayCount = value % 1 !== 0 ? count.toFixed(1) : Math.ceil(count);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="bg-[#111]/40 backdrop-blur-xl p-4 sm:p-5 rounded-2xl border border-white/5 hover:border-[#ffb400]/40 transition-all duration-300 shadow-lg hover:shadow-[0_0_30px_rgba(255,180,0,0.15)] flex items-center gap-4 group"
    >
      <div className="w-12 h-12 bg-[#ffb400]/10 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-[#ffb400]/20 transition-colors duration-300 border border-[#ffb400]/10 group-hover:border-[#ffb400]/30">
        <Icon className="w-5 h-5 text-[#ffb400]" />
      </div>
      <div>
        <h4 className="text-xl sm:text-2xl font-black text-white flex items-baseline">
          {displayCount}
          <span className="text-[#ffb400] text-lg font-bold ml-0.5">{suffix}</span>
        </h4>
        <p className="text-gray-400 text-[10px] sm:text-xs font-semibold uppercase tracking-widest">{label}</p>
      </div>
    </motion.div>
  );
}
