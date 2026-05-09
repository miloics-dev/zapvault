import type { ExportFormat } from "../../types/domain";

export const EXPORT_ACTION_LABELS: Record<ExportFormat, string> = {
  pdf: "Exportar PDF",
  csv: "Exportar CSV",
  html: "Exportar HTML",
  summary: "Relatorio resumido",
};

export const exportComingSoonMessage =
  "Modulo de exportacao planejado. O MVP mantem os botoes visiveis como contrato de interface.";
