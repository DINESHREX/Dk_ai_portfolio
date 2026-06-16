"use client";

import { SectionHeading } from "./ui/SectionHeading";
import { CircularProgress } from "./ui/CircularProgress";

const skills = [
  { label: "Python", percentage: 95 },
  { label: "Machine Learning", percentage: 90 },
  { label: "Deep Learning", percentage: 88 },
  { label: "PyTorch", percentage: 90 },
  { label: "TensorFlow", percentage: 85 },
  { label: "NLP", percentage: 88 },
  { label: "Computer Vision", percentage: 85 },
  { label: "SQL", percentage: 80 },
  { label: "Flask", percentage: 80 },
  { label: "Git", percentage: 85 },
];

export function Skills() {
  return (
    <section id="skills" className="py-24 relative w-full container mx-auto px-6 md:px-12">
      <SectionHeading title="My Skills" backgroundText="Skills" />

      <div className="mt-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-12 gap-x-6 w-full lg:w-4/5 mx-auto">
        {skills.map((skill, idx) => (
          <CircularProgress key={idx} percentage={skill.percentage} label={skill.label} />
        ))}
      </div>
    </section>
  );
}
