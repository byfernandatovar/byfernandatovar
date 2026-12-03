import { LocaleLink } from "../lib/i18n";
import React from "react";

interface ButtonStyleProps {
  variant?: "primary" | "secondary";
  tone?: "light" | "dark";
}

function buttonStyles({ variant = "primary", tone = "light" }: ButtonStyleProps) {
  const base = "inline-flex items-center justify-center cursor-pointer px-8 py-3 rounded-sm font-medium transition-all duration-300 ease-in-out uppercase tracking-wider text-sm";
  const style = variant === "primary"
    ? "bg-[#BE9B5F] text-[#F0EBE1] hover:bg-[#A59B82] hover:shadow-lg"
    : tone === "dark"
      ? "bg-transparent border-2 border-[#2C2A29] text-[#2C2A29] hover:bg-[#2C2A29] hover:text-[#F0EBE1] hover:shadow-lg"
      : "bg-transparent border-2 border-white text-white hover:bg-white hover:text-black hover:shadow-lg";
  return `${base} ${style}`;
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, ButtonStyleProps {
  children: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", tone = "light", className = "", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={`${buttonStyles({ variant, tone })} ${className}`}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export function ButtonLink({ variant = "primary", tone = "light", className = "", ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement> & ButtonStyleProps) {
  return <LocaleLink className={`${buttonStyles({ variant, tone })} ${className}`} {...props} />;
}

export default Button;
