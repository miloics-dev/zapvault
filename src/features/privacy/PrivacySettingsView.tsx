import { Database, KeyRound, Lock, ShieldCheck, UploadCloud } from "lucide-react";
import { SectionHeader } from "../../components/layout/SectionHeader";
import { Panel } from "../../components/ui/Panel";

const principles = [
  {
    title: "Importacao manual",
    text: "O usuario escolhe um arquivo .zip exportado oficialmente pelo WhatsApp com midia incluida.",
    icon: <UploadCloud size={22} />,
  },
  {
    title: "Sem scraping",
    text: "O app nao acessa WhatsApp Web, nao automatiza coleta e nao contorna restricoes.",
    icon: <ShieldCheck size={22} />,
  },
  {
    title: "Local-first",
    text: "A direcao do produto prioriza armazenamento local e controle do usuario sobre os dados.",
    icon: <Database size={22} />,
  },
  {
    title: "Backup criptografado",
    text: "Planejado para uma fase futura, com consentimento e configuracao explicita.",
    icon: <KeyRound size={22} />,
  },
];

export const PrivacySettingsView = () => (
  <div className="space-y-8">
    <SectionHeader
      eyebrow="Privacidade e seguranca"
      title="Limites claros para dados sensiveis"
      description="Conversas podem conter dados de terceiros. O ZAPVault nasce com uma fronteira simples: somente importacao manual, armazenamento local e evolucao responsavel."
    />

    <div className="grid gap-4 md:grid-cols-2">
      {principles.map((principle) => (
        <Panel key={principle.title} className="p-5">
          <span className="grid h-11 w-11 place-items-center rounded-md border border-br-green/30 bg-br-green/10 text-br-green">
            {principle.icon}
          </span>
          <h2 className="mt-5 font-display text-xl text-br-white">{principle.title}</h2>
          <p className="mt-2 text-sm leading-6 text-br-silver">{principle.text}</p>
        </Panel>
      ))}
    </div>

    <Panel className="p-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-start">
        <span className="grid h-12 w-12 place-items-center rounded-md border border-white/10 bg-white/[0.04] text-br-green">
          <Lock size={24} />
        </span>
        <div>
          <h2 className="font-display text-2xl text-br-white">Uso profissional exige governanca</h2>
          <p className="mt-3 text-sm leading-6 text-br-silver">
            Caso o projeto evolua para atendimento comercial, sera necessario revisar LGPD, base legal, consentimento,
            politicas de retencao, exclusao de dados, controle de acesso e trilha de auditoria.
          </p>
        </div>
      </div>
    </Panel>
  </div>
);
