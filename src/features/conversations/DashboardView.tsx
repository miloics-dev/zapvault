import { Archive, FileUp, MessageSquareText, Paperclip, Search, Tags, Users } from "lucide-react";
import type { Conversation, DashboardStats } from "../../types/domain";
import type { ViewId } from "../../app/navigation";
import { SectionHeader } from "../../components/layout/SectionHeader";
import { MetricCard } from "../../components/cards/MetricCard";
import { Panel } from "../../components/ui/Panel";
import { Button } from "../../components/ui/Button";
import { TagPill } from "../../components/tags/TagPill";

interface DashboardViewProps {
  stats: DashboardStats;
  conversations: Conversation[];
  onNavigate: (view: ViewId) => void;
  onSelectConversation: (conversationId: string) => void;
}

export const DashboardView = ({
  stats,
  conversations,
  onNavigate,
  onSelectConversation,
}: DashboardViewProps) => {
  const latestConversations = conversations.slice(0, 3);

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="BlackRaptor Studio / Produto interno"
        title="Cofre digital de conversas"
        description="Arquive exportacoes oficiais do WhatsApp, encontre historicos importantes e prepare a base para busca avancada, tags, relatorios e analise inteligente."
        actions={
          <>
            <Button icon={<FileUp size={16} />} onClick={() => onNavigate("import")} variant="primary">
              Importar conversa
            </Button>
            <Button icon={<Search size={16} />} onClick={() => onNavigate("library")}>
              Buscar acervo
            </Button>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          detail="Conversas exportadas e catalogadas no cofre."
          icon={<Archive size={22} />}
          label="Conversas"
          value={stats.totalConversations}
        />
        <MetricCard
          detail="Mensagens processadas pelo parser inicial."
          icon={<MessageSquareText size={22} />}
          label="Mensagens"
          value={stats.totalMessages}
        />
        <MetricCard
          detail="Pessoas encontradas nos historicos importados."
          icon={<Users size={22} />}
          label="Participantes"
          value={stats.totalParticipants}
        />
        <MetricCard
          detail="Midias e documentos extraidos dos ZIPs importados."
          icon={<Paperclip size={22} />}
          label="Anexos"
          value={stats.totalAttachments}
        />
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.4fr_0.8fr]">
        <Panel className="p-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase text-br-green">Ultimas importacoes</p>
              <h2 className="mt-2 font-display text-2xl text-br-white">Conversas recentes</h2>
            </div>
            <Button size="sm" variant="ghost" onClick={() => onNavigate("library")}>
              Ver todas
            </Button>
          </div>

          <div className="mt-5 divide-y divide-white/10">
            {latestConversations.length > 0 ? (
              latestConversations.map((conversation) => (
                <button
                  key={conversation.id}
                  className="flex w-full flex-col gap-3 py-4 text-left transition hover:bg-white/[0.02] focus:outline-none focus:ring-2 focus:ring-br-green/70 sm:flex-row sm:items-center sm:justify-between"
                  type="button"
                  onClick={() => onSelectConversation(conversation.id)}
                >
                  <span>
                    <span className="block font-display text-lg font-semibold text-br-white">{conversation.title}</span>
                    <span className="mt-1 block text-sm text-br-silver">
                      {conversation.messages.length} mensagens · {conversation.participants.length} participantes
                    </span>
                  </span>
                  <span className="flex flex-wrap gap-2">
                    {conversation.tags.slice(0, 3).map((tagId) => (
                      <TagPill key={tagId} tagId={tagId} compact />
                    ))}
                  </span>
                </button>
              ))
            ) : (
              <div className="rounded-lg border border-white/10 bg-br-black/45 p-6 text-sm leading-6 text-br-silver">
                Nenhuma conversa importada ainda. Use o fluxo de importacao para carregar um arquivo .zip exportado
                oficialmente pelo WhatsApp com midia incluida.
              </div>
            )}
          </div>
        </Panel>

        <Panel className="p-5">
          <p className="font-mono text-xs uppercase text-br-green">Atalhos</p>
          <h2 className="mt-2 font-display text-2xl text-br-white">Operacoes rapidas</h2>
          <div className="mt-5 grid gap-3">
            <Button icon={<FileUp size={16} />} onClick={() => onNavigate("import")} variant="primary">
              Importar .zip
            </Button>
            <Button icon={<Archive size={16} />} onClick={() => onNavigate("library")}>
              Organizar biblioteca
            </Button>
            <Button icon={<Tags size={16} />} onClick={() => onNavigate("tags")}>
              Gerenciar tags
            </Button>
          </div>
          <p className="mt-5 text-sm leading-6 text-br-silver">
            O MVP roda no navegador, extrai ZIPs oficiais do WhatsApp localmente e prepara o cofre para IndexedDB,
            exportacao futura e analise inteligente.
          </p>
        </Panel>
      </div>
    </div>
  );
};
