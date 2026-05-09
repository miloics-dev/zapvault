import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/utils/cn";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  icon?: ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "disabled";
  size?: "sm" | "md";
}

const variants = {
  primary:
    "border-br-green/70 bg-br-green text-br-black shadow-green hover:bg-br-white hover:border-br-white",
  secondary:
    "border-br-green/35 bg-br-vault/70 text-br-white hover:border-br-green hover:bg-br-green/10",
  ghost:
    "border-white/10 bg-white/[0.03] text-br-silver hover:border-br-green/50 hover:text-br-white",
  disabled:
    "cursor-not-allowed border-white/10 bg-white/[0.02] text-br-silver/45",
};

const sizes = {
  sm: "h-9 px-3 text-xs",
  md: "min-h-11 px-4 text-sm",
};

export const Button = ({
  children,
  icon,
  variant = "secondary",
  size = "md",
  className,
  disabled,
  ...props
}: ButtonProps) => (
  <button
    className={cn(
      "inline-flex items-center justify-center gap-2 rounded-md border font-mono uppercase transition focus:outline-none focus:ring-2 focus:ring-br-green/70 focus:ring-offset-2 focus:ring-offset-br-black",
      sizes[size],
      disabled ? variants.disabled : variants[variant],
      className,
    )}
    disabled={disabled}
    {...props}
  >
    {icon}
    <span>{children}</span>
  </button>
);
