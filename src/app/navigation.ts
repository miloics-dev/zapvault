export type ViewId = "dashboard" | "import" | "library" | "viewer" | "tags" | "ai" | "privacy";

export const NAV_ITEMS: Array<{
  id: ViewId;
  label: string;
  description: string;
}> = [
  {
    id: "dashboard",
    label: "Dashboard",
    description: "Visao operacional do cofre",
  },
  {
    id: "import",
    label: "Importar",
    description: "Entrada manual de .txt",
  },
  {
    id: "library",
    label: "Conversas",
    description: "Biblioteca arquivada",
  },
  {
    id: "viewer",
    label: "Visualizador",
    description: "Timeline pesquisavel",
  },
  {
    id: "tags",
    label: "Tags",
    description: "Organizacao e contexto",
  },
  {
    id: "ai",
    label: "Analise Inteligente",
    description: "Modulo futuro",
  },
  {
    id: "privacy",
    label: "Privacidade",
    description: "Seguranca e limites",
  },
];
