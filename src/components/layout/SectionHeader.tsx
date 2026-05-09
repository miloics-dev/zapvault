import type { ReactNode } from "react";

interface SectionHeaderProps {
  eyebrow?: string;
  title?: string;
  titleContent?: ReactNode;
  description?: string;
  actions?: ReactNode;
}

export const SectionHeader = ({ eyebrow, title, titleContent, description, actions }: SectionHeaderProps) => (
  <header className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
    <div className="max-w-3xl">
      {eyebrow && (
        <p className="font-mono text-xs uppercase text-br-green">{eyebrow}</p>
      )}
      {titleContent ?? (
        <h1 className="mt-2 font-display text-3xl font-semibold text-br-white md:text-4xl">{title}</h1>
      )}
      {description && <p className="mt-3 max-w-2xl text-sm leading-6 text-br-silver">{description}</p>}
    </div>
    {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
  </header>
);
