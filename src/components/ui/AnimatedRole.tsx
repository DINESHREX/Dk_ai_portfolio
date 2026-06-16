"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const roles = [
  "AI / MACHINE LEARNING ENGINEER",
  "GENERATIVE AI DEVELOPER",
  "NLP ENGINEER",
  "COMPUTER VISION ENGINEER",
  "FULL STACK AI DEVELOPER"
];

export function AnimatedRole() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let typingSpeed = isDeleting ? 30 : 60;

    if (!isDeleting && text === currentRole) {
      typingSpeed = 2000; // Pause at the end of typing
      setIsDeleting(true);
    } else if (isDeleting && text === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
      typingSpeed = 500; // Pause before typing next
    }

    const timer = setTimeout(() => {
      setText(currentRole.substring(0, text.length + (isDeleting ? -1 : 1)));
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [text, isDeleting, roleIndex]);

  return (
    <div className="text-base sm:text-lg md:text-xl lg:text-xl xl:text-2xl font-bold text-[#ffb400] tracking-widest uppercase h-8 flex items-center mb-6 justify-center lg:justify-start">
      <span>{text}</span>
      <motion.span
        animate={{ opacity: [0, 1, 0] }}
        transition={{ repeat: Infinity, duration: 0.8 }}
        className="w-2.5 h-5 lg:h-6 bg-[#ffb400] ml-2 inline-block"
      />
    </div>
  );
}
