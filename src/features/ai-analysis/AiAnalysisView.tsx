import { BrainCircuit, CalendarClock, Coins, FileText, Handshake, ListChecks, Sparkles, UserSearch } from "lucide-react";
import { SectionHeader } from "../../components/layout/SectionHeader";
import { Panel } from "../../components/ui/Panel";
import { Button } from "../../components/ui/Button";

const futureCapabilities = [
  { label: "Resumir conversa", icon: <FileText size={18} /> },
  { label: "Encontrar pendencias", icon: <ListChecks size={18} /> },
  { label: "Datas e compromissos", icon: <CalendarClock size={18} /> },
  { label: "Cobranças e valores", icon: <Coins size={18} /> },
  { label: "Acordos combinados", icon: <Handshake size={18} /> },
  { label: "Nomes e empresas", icon: <UserSearch size={18} /> },
];

export const AiAnalysisView = () => (
  <div className="space-y-8">
    <SectionHeader
      eyebrow="Modulo futuro"
      title="Analise Inteligente"
      description="Area reservada para IA local ou integrada posteriormente. Nenhuma API externa esta conectada neste MVP."
    />

    <Panel className="overflow-hidden p-6">
      <div className="grid gap-8 xl:grid-cols-[0.9fr_1.1fr]">
        <div>
          <span className="grid h-14 w-14 place-items-center rounded-md border border-br-green/35 bg-br-green/10 text-br-green shadow-green">
            <BrainCircuit size={28} />
          </span>
          <h2 className="mt-5 font-display text-2xl text-br-white">Preparado, mas desligado por design</h2>
          <p className="mt-3 text-sm leading-6 text-br-silver">
            A estrutura separa este modulo para que resumos, extracao de pendencias e relatorios executivos sejam
            adicionados com consentimento claro, configuracao explicita e politica de privacidade propria.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {futureCapabilities.map((capability) => (
            <Button key={capability.label} disabled icon={capability.icon} variant="disabled">
              {capability.label}
            </Button>
          ))}
        </div>
      </div>
      <div className="mt-6 rounded-lg border border-br-green/20 bg-br-green/8 p-4">
        <p className="inline-flex items-center gap-2 font-mono text-xs uppercase text-br-green">
          <Sparkles size={14} />
          Coming soon
        </p>
        <p className="mt-2 text-sm leading-6 text-br-silver">
          O MVP nao envia conversas para servicos de IA. Qualquer evolucao deve deixar claro onde os dados sao
          processados, como sao protegidos e como o usuario controla essa etapa.
        </p>
      </div>
    </Panel>
  </div>
);
