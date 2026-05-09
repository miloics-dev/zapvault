import { Archive, Download, Edit3, FileText, Save, Search, X } from "lucide-react";
import { type FormEvent, useEffect, useState } from "react";
import { SectionHeader } from "../../components/layout/SectionHeader";
import { ConversationTimeline } from "../../components/conversations/ConversationTimeline";
import { Panel } from "../../components/ui/Panel";
import { TextInput } from "../../components/ui/TextInput";
import { Button } from "../../components/ui/Button";
import { TagPill } from "../../components/tags/TagPill";
import { EXPORT_ACTION_LABELS, exportComingSoonMessage } from "../export/exportActions";
import type { Conversation } from "../../types/domain";

interface ConversationViewerProps {
  conversation?: Conversation;
  onOpenLibrary: () => void;
  onRenameConversation: (conversationId: string, title: string) => void;
}

export const ConversationViewer = ({
  conversation,
  onOpenLibrary,
  onRenameConversation,
}: ConversationViewerProps) => {
  const [query, setQuery] = useState("");
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [draftTitle, setDraftTitle] = useState("");

  useEffect(() => {
    setDraftTitle(conversation?.title ?? "");
    setIsEditingTitle(false);
  }, [conversation?.id, conversation?.title]);

  if (!conversation) {
    return (
      <div className="space-y-8">
        <SectionHeader
          eyebrow="Visualizador"
          title="Nenhuma conversa selecionada"
          description="Abra uma conversa pela biblioteca ou importe um novo arquivo .txt."
          actions={
            <Button icon={<Archive size={16} />} onClick={onOpenLibrary} variant="primary">
              Ir para biblioteca
            </Button>
          }
        />
      </div>
    );
  }

  const submitTitle = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanTitle = draftTitle.trim();

    if (!cleanTitle) {
      return;
    }

    onRenameConversation(conversation.id, cleanTitle);
    setIsEditingTitle(false);
  };

  const cancelTitleEdit = () => {
    setDraftTitle(conversation.title);
    setIsEditingTitle(false);
  };

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Timeline"
        titleContent={
          isEditingTitle ? (
            <form className="mt-2 flex max-w-3xl flex-col gap-3 sm:flex-row" onSubmit={submitTitle}>
              <TextInput
                aria-label="Titulo da conversa"
                autoFocus
                value={draftTitle}
                onChange={(event) => setDraftTitle(event.target.value)}
              />
              <div className="flex gap-2">
                <Button icon={<Save size={16} />} type="submit" variant="primary">
                  Salvar
                </Button>
                <Button icon={<X size={16} />} type="button" variant="ghost" onClick={cancelTitleEdit}>
                  Cancelar
                </Button>
              </div>
            </form>
          ) : (
            <h1 className="mt-2 font-display text-3xl font-semibold text-br-white md:text-4xl">
              {conversation.title}
            </h1>
          )
        }
        description={`${conversation.messages.length} mensagens · ${conversation.participants.length} participantes · arquivo ${conversation.sourceFile}`}
        actions={
          <>
            <Button icon={<Edit3 size={16} />} onClick={() => setIsEditingTitle(true)} variant="secondary">
              Editar titulo
            </Button>
            <Button icon={<Archive size={16} />} onClick={onOpenLibrary}>
              Trocar conversa
            </Button>
          </>
        }
      />

      <Panel className="p-5">
        <div className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
          <div>
            <label className="space-y-2">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase text-br-silver">
                <Search size={14} />
                Buscar nesta conversa
              </span>
              <TextInput
                placeholder="Digite palavra, nome, valor ou data"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </label>
            <div className="mt-4 flex flex-wrap gap-2">
              {conversation.tags.map((tagId) => (
                <TagPill key={tagId} tagId={tagId} />
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-white/10 bg-br-black/45 p-4">
            <p className="font-mono text-xs uppercase text-br-cyan">Exportacao futura</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {Object.entries(EXPORT_ACTION_LABELS).map(([format, label]) => (
                <Button
                  key={format}
                  disabled
                  icon={format === "summary" ? <FileText size={15} /> : <Download size={15} />}
                  size="sm"
                  variant="disabled"
                >
                  {label}
                </Button>
              ))}
            </div>
            <p className="mt-3 text-xs leading-5 text-br-silver">{exportComingSoonMessage}</p>
          </div>
        </div>
      </Panel>

      <ConversationTimeline conversation={conversation} query={query} />
    </div>
  );
};
