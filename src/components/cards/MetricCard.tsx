import type { ReactNode } from "react";
import { Panel } from "../ui/Panel";

interface MetricCardProps {
  label: string;
  value: string | number;
  detail: string;
  icon: ReactNode;
}

export const MetricCard = ({ label, value, detail, icon }: MetricCardProps) => (
  <Panel className="relative overflow-hidden p-5">
    <div className="absolute inset-x-0 top-0 h-px bg-green-line" />
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="font-mono text-[11px] uppercase text-br-silver/70">{label}</p>
        <strong className="mt-3 block font-display text-3xl text-br-white">{value}</strong>
      </div>
      <div className="rounded-md border border-br-green/25 bg-br-green/10 p-2 text-br-green">{icon}</div>
    </div>
    <p className="mt-4 text-sm text-br-silver">{detail}</p>
  </Panel>
);
