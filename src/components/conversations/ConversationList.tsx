import { Calendar, ChevronRight, MessageSquareText, Paperclip, Users } from "lucide-react";
import type { Conversation } from "../../types/domain";
import { formatConversationRange } from "../../lib/utils/date";
import { TagPill } from "../tags/TagPill";
import { cn } from "../../lib/utils/cn";

interface ConversationListProps {
  conversations: Conversation[];
  selectedId?: string;
  onSelect: (conversationId: string) => void;
}

export const ConversationList = ({ conversations, selectedId, onSelect }: ConversationListProps) => {
  if (conversations.length === 0) {
    return (
      <div className="rounded-lg border border-white/10 bg-br-black/45 p-8 text-center text-sm text-br-silver">
        Nenhuma conversa encontrada com os filtros atuais.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {conversations.map((conversation) => (
        <button
          key={conversation.id}
          className={cn(
            "w-full rounded-lg border bg-br-black/42 p-4 text-left transition focus:outline-none focus:ring-2 focus:ring-br-green/70",
            selectedId === conversation.id
              ? "border-br-green/55 shadow-green"
              : "border-white/10 hover:border-br-green/35 hover:bg-br-vault/70",
          )}
          type="button"
          onClick={() => onSelect(conversation.id)}
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div className="min-w-0">
              <h3 className="font-display text-lg font-semibold text-br-white">{conversation.title}</h3>
              <p className="mt-1 truncate text-sm text-br-silver">{conversation.sourceFile}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {conversation.tags.map((tagId) => (
                  <TagPill key={tagId} tagId={tagId} compact />
                ))}
              </div>
            </div>
            <ChevronRight className="hidden text-br-green md:block" size={20} />
          </div>

          <div className="mt-5 grid gap-3 text-xs text-br-silver sm:grid-cols-2 xl:grid-cols-4">
            <span className="inline-flex items-center gap-2">
              <MessageSquareText size={15} />
              {conversation.messages.length} mensagens
            </span>
            <span className="inline-flex items-center gap-2">
              <Users size={15} />
              {conversation.participants.length} participantes
            </span>
            <span className="inline-flex items-center gap-2">
              <Paperclip size={15} />
              {conversation.attachments.length} anexos
            </span>
            <span className="inline-flex items-center gap-2">
              <Calendar size={15} />
              {formatConversationRange(conversation.firstMessageAt, conversation.lastMessageAt)}
            </span>
          </div>
        </button>
      ))}
    </div>
  );
};
