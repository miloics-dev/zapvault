import type { ReactNode } from "react";
import { cn } from "../../lib/utils/cn";

interface PanelProps {
  children: ReactNode;
  className?: string;
}

export const Panel = ({ children, className }: PanelProps) => (
  <section
    className={cn(
      "rounded-lg border border-white/10 bg-br-graphite/86 shadow-panel backdrop-blur",
      className,
    )}
  >
    {children}
  </section>
);
