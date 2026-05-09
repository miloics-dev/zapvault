import type { SelectHTMLAttributes } from "react";
import { cn } from "../../lib/utils/cn";

export const Select = ({ className, children, ...props }: SelectHTMLAttributes<HTMLSelectElement>) => (
  <select
    className={cn(
      "h-11 w-full rounded-md border border-white/10 bg-br-black/55 px-3 font-sans text-sm text-br-white outline-none transition focus:border-br-green/70 focus:ring-2 focus:ring-br-green/20",
      className,
    )}
    {...props}
  >
    {children}
  </select>
);
