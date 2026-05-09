import type { Tag } from "../../types/domain";

export const TAGS: Tag[] = [
  {
    id: "contrato",
    label: "Contrato",
    description: "Conversas com termos, aceite, assinatura ou entregaveis formais.",
    accent: "#62EC4D",
  },
  {
    id: "cliente",
    label: "Cliente",
    description: "Historico ligado a atendimento, briefing ou relacionamento comercial.",
    accent: "#1B5E20",
  },
  {
    id: "financeiro",
    label: "Financeiro",
    description: "Pagamentos, cobrancas, notas, valores e repasses.",
    accent: "#6EF0B8",
  },
  {
    id: "pendente",
    label: "Pendente",
    description: "Itens que exigem resposta, revisao ou decisao futura.",
    accent: "#F6C85F",
  },
  {
    id: "importante",
    label: "Importante",
    description: "Mensagens criticas que precisam ficar em destaque.",
    accent: "#FF6B6B",
  },
  {
    id: "pessoal",
    label: "Pessoal",
    description: "Conversas privadas e memorias que exigem cuidado extra.",
    accent: "#B58CFF",
  },
  {
    id: "trabalho",
    label: "Trabalho",
    description: "Rotina profissional, alinhamentos e acompanhamento de tarefas.",
    accent: "#9AF18A",
  },
];

export const getTagById = (id: Tag["id"]) => TAGS.find((tag) => tag.id === id);
