import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline";
  size?: "default" | "lg" | "sm" | "icon";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap rounded-full font-bold uppercase tracking-wider transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffb400] disabled:pointer-events-none disabled:opacity-50",
          {
            "bg-[#ffb400] text-[#0b0b0b] hover:bg-[#e6a200] shadow-[0_0_15px_rgba(255,180,0,0.3)] hover:shadow-[0_0_25px_rgba(255,180,0,0.5)]": variant === "default",
            "border-2 border-[#ffb400] text-[#ffb400] hover:bg-[#ffb400] hover:text-[#0b0b0b]": variant === "outline",
            "h-12 px-8 py-3 text-sm": size === "default",
            "h-14 px-10 text-base": size === "lg",
            "h-10 px-6 text-xs": size === "sm",
            "h-12 w-12 p-0 flex items-center justify-center": size === "icon",
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
