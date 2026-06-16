import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  backgroundText: string;
  className?: string;
}

export function SectionHeading({ title, backgroundText, className }: SectionHeadingProps) {
  return (
    <div className={cn("relative flex items-center justify-center py-12 md:py-20 w-full overflow-hidden", className)}>
      <h2 className="absolute text-6xl md:text-8xl lg:text-9xl font-black text-faded-bg select-none uppercase tracking-widest text-center w-full whitespace-nowrap">
        {backgroundText}
      </h2>
      <h3 className="relative text-3xl md:text-5xl font-bold uppercase z-10 text-white flex gap-3">
        {title.split(' ').map((word, i, arr) => {
          // Typically the last word or specific words are highlighted. Let's highlight the last word.
          const isAccent = i === arr.length - 1 && arr.length > 1;
          return (
            <span key={i} className={isAccent ? "text-[#ffb400]" : ""}>
              {word}
            </span>
          );
        })}
      </h3>
    </div>
  );
}
