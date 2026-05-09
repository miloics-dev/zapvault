import {
  AlertTriangle,
  Archive,
  Download,
  Edit3,
  FileText,
  HardDrive,
  Image,
  Music,
  Paperclip,
  Save,
  Search,
  Video,
  X,
} from "lucide-react";
import { type FormEvent, useEffect, useState } from "react";
import { SectionHeader } from "../../components/layout/SectionHeader";
import { ConversationTimeline } from "../../components/conversations/ConversationTimeline";
import { MediaPreview } from "../../components/conversations/MediaPreview";
import { Panel } from "../../components/ui/Panel";
import { TextInput } from "../../components/ui/TextInput";
import { Button } from "../../components/ui/Button";
import { TagPill } from "../../components/tags/TagPill";
import { EXPORT_ACTION_LABELS, exportComingSoonMessage } from "../export/exportActions";
import { cn } from "../../lib/utils/cn";
import { formatBytes } from "../../lib/utils/file";
import type { Conversation } from "../../types/domain";
import type { MediaItem } from "../../types/archive";

type MediaCategoryId = "image" | "video" | "audio" | "document";

interface MediaCategoryConfig {
  emptyLabel: string;
  id: MediaCategoryId;
  label: string;
}

const MEDIA_CATEGORIES: MediaCategoryConfig[] = [
  { emptyLabel: "Nenhuma imagem indexada neste cofre.", id: "image", label: "Imagens" },
  { emptyLabel: "Nenhum video indexado neste cofre.", id: "video", label: "Videos" },
  { emptyLabel: "Nenhum audio indexado neste cofre.", id: "audio", label: "Audios" },
  { emptyLabel: "Nenhum documento ou outro arquivo indexado neste cofre.", id: "document", label: "Docs/outros" },
];

const getCategoryMediaItems = (mediaItems: MediaItem[], categoryId: MediaCategoryId) =>
  mediaItems.filter((mediaItem) =>
    categoryId === "document" ? mediaItem.type === "document" || mediaItem.type === "other" : mediaItem.type === categoryId,
  );

const getCategorySize = (mediaItems: MediaItem[]) =>
  mediaItems.reduce((totalSize, mediaItem) => totalSize + mediaItem.size, 0);

interface ConversationViewerProps {
  conversation?: Conversation;
  onOpenLibrary: () => void;
  onRenameConversation: (conversationId: string, title: string) => void;
}

interface MediaCategoryPageProps {
  category: MediaCategoryConfig;
  mediaItems: MediaItem[];
  onBack: () => void;
}

const MediaCategoryPage = ({ category, mediaItems, onBack }: MediaCategoryPageProps) => {
  const totalSize = getCategorySize(mediaItems);

  return (
    <Panel className="p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase text-br-green">Midias do cofre</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-br-white">{category.label}</h2>
          <p className="mt-2 text-sm text-br-silver">
            {mediaItems.length} item(ns) - {formatBytes(totalSize)}
          </p>
        </div>
        <Button icon={<Archive size={16} />} onClick={onBack} variant="secondary">
          Voltar para timeline
        </Button>
      </div>

      {mediaItems.length > 0 ? (
        <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {mediaItems.map((mediaItem) => (
            <MediaPreview key={mediaItem.id} compact mediaItem={mediaItem} />
          ))}
        </div>
      ) : (
        <div className="mt-5 rounded-lg border border-white/10 bg-br-black/45 p-6 text-sm text-br-silver">
          {category.emptyLabel}
        </div>
      )}
    </Panel>
  );
};

export const ConversationViewer = ({
  conversation,
  onOpenLibrary,
  onRenameConversation,
}: ConversationViewerProps) => {
  const [query, setQuery] = useState("");
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [draftTitle, setDraftTitle] = useState("");
  const [activeMediaCategory, setActiveMediaCategory] = useState<MediaCategoryId>();

  useEffect(() => {
    setDraftTitle(conversation?.title ?? "");
    setIsEditingTitle(false);
    setActiveMediaCategory(undefined);
  }, [conversation?.id, conversation?.title]);

  if (!conversation) {
    return (
      <div className="space-y-8">
        <SectionHeader
          eyebrow="Visualizador"
          title="Nenhuma conversa selecionada"
          description="Abra uma conversa pela biblioteca ou importe um novo arquivo .zip."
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

  const mediaItems = conversation.mediaItems ?? [];
  const activeCategory = MEDIA_CATEGORIES.find((category) => category.id === activeMediaCategory);
  const activeCategoryMediaItems = activeCategory ? getCategoryMediaItems(mediaItems, activeCategory.id) : [];
  const mediaSummaryCards = conversation.archive
    ? [
        {
          icon: <Image size={17} />,
          label: "Imagens",
          mediaItems: getCategoryMediaItems(mediaItems, "image"),
          value: conversation.archive.imageCount,
          categoryId: "image" as const,
        },
        {
          icon: <Video size={17} />,
          label: "Videos",
          mediaItems: getCategoryMediaItems(mediaItems, "video"),
          value: conversation.archive.videoCount,
          categoryId: "video" as const,
        },
        {
          icon: <Music size={17} />,
          label: "Audios",
          mediaItems: getCategoryMediaItems(mediaItems, "audio"),
          value: conversation.archive.audioCount,
          categoryId: "audio" as const,
        },
        {
          icon: <Paperclip size={17} />,
          label: "Docs/outros",
          mediaItems: getCategoryMediaItems(mediaItems, "document"),
          value: conversation.archive.documentCount + conversation.archive.otherCount,
          categoryId: "document" as const,
        },
      ]
    : [];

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
        description={`${conversation.messages.length} mensagens - ${conversation.participants.length} participantes - ${mediaItems.length} midias - arquivo ${conversation.sourceFile}`}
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

      {conversation.archive && (
        <Panel className="p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <p className="font-mono text-xs uppercase text-br-green">Indice local do cofre</p>
              <h2 className="mt-2 font-display text-2xl text-br-white">{conversation.archive.originalZipName}</h2>
              <p className="mt-2 text-sm leading-6 text-br-silver">
                {conversation.archive.vaultPath} - {formatBytes(conversation.archive.totalSize)}
              </p>
            </div>
            <span className="grid h-12 w-12 place-items-center rounded-md border border-br-green/30 bg-br-green/10 text-br-green">
              <HardDrive size={24} />
            </span>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
            {mediaSummaryCards.map((item) => (
              <button
                key={item.label}
                className={cn(
                  "rounded-md border p-3 text-left transition focus:outline-none focus:ring-2 focus:ring-br-green/70",
                  activeMediaCategory === item.categoryId
                    ? "border-br-green/55 bg-br-green/10 shadow-green"
                    : "border-white/10 bg-br-black/45 hover:border-br-green/45 hover:bg-br-vault/70",
                )}
                type="button"
                onClick={() => setActiveMediaCategory(item.categoryId)}
              >
                <p className="inline-flex items-center gap-2 font-mono text-xs uppercase text-br-silver">
                  {item.icon}
                  {item.label}
                </p>
                <strong className="mt-2 block font-display text-2xl text-br-white">{item.value}</strong>
                <span className="mt-1 block text-xs text-br-silver">{formatBytes(getCategorySize(item.mediaItems))}</span>
              </button>
            ))}
            <button
              className={cn(
                "rounded-md border p-3 text-left transition focus:outline-none focus:ring-2 focus:ring-br-green/70",
                activeMediaCategory
                  ? "border-white/10 bg-br-black/45 hover:border-br-green/45 hover:bg-br-vault/70"
                  : "border-br-green/55 bg-br-green/10 shadow-green",
              )}
              type="button"
              onClick={() => setActiveMediaCategory(undefined)}
            >
              <p className="inline-flex items-center gap-2 font-mono text-xs uppercase text-br-silver">
                <FileText size={17} />
                Mensagens
              </p>
              <strong className="mt-2 block font-display text-2xl text-br-white">
                {conversation.archive.messageCount}
              </strong>
            </button>
          </div>

          {conversation.importReport && conversation.importReport.warnings.length > 0 && (
            <div className="mt-4 space-y-2">
              {conversation.importReport.warnings.map((warning) => (
                <p
                  key={warning}
                  className="inline-flex items-start gap-2 rounded-md border border-yellow-300/20 bg-yellow-300/10 px-3 py-2 text-sm leading-6 text-yellow-100"
                >
                  <AlertTriangle className="mt-1 shrink-0" size={16} />
                  {warning}
                </p>
              ))}
            </div>
          )}

          {conversation.importReport && conversation.importReport.errors.length > 0 && (
            <div className="mt-4 rounded-md border border-red-300/20 bg-red-400/10 p-3">
              <p className="font-mono text-xs uppercase text-red-100">Erros de arquivos ignorados</p>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-red-100/90">
                {conversation.importReport.errors.slice(0, 5).map((error) => (
                  <li key={error}>{error}</li>
                ))}
              </ul>
            </div>
          )}
        </Panel>
      )}

      {activeCategory ? (
        <MediaCategoryPage
          category={activeCategory}
          mediaItems={activeCategoryMediaItems}
          onBack={() => setActiveMediaCategory(undefined)}
        />
      ) : (
        <>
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
                <p className="font-mono text-xs uppercase text-br-green">Exportacao futura</p>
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
        </>
      )}
    </div>
  );
};
