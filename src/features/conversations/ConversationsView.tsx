import { Filter, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { SectionHeader } from "../../components/layout/SectionHeader";
import { ConversationList } from "../../components/conversations/ConversationList";
import { Panel } from "../../components/ui/Panel";
import { TextInput } from "../../components/ui/TextInput";
import { Select } from "../../components/ui/Select";
import { TAGS } from "../../lib/constants/tags";
import { normalizeSearchText } from "../search/searchMessages";
import { parseBrazilianDate } from "../../lib/utils/date";
import type { Conversation, TagId } from "../../types/domain";

interface ConversationsViewProps {
  conversations: Conversation[];
  selectedConversationId?: string;
  onSelectConversation: (conversationId: string) => void;
}

export const ConversationsView = ({
  conversations,
  selectedConversationId,
  onSelectConversation,
}: ConversationsViewProps) => {
  const [query, setQuery] = useState("");
  const [participant, setParticipant] = useState("all");
  const [tag, setTag] = useState<TagId | "all">("all");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const participants = useMemo(
    () =>
      Array.from(new Set(conversations.flatMap((conversation) => conversation.participants.map((item) => item.name)))),
    [conversations],
  );

  const filteredConversations = useMemo(() => {
    const normalizedQuery = normalizeSearchText(query);
    const from = fromDate ? new Date(`${fromDate}T00:00:00`) : null;
    const to = toDate ? new Date(`${toDate}T23:59:59`) : null;

    return conversations.filter((conversation) => {
      const searchableText = normalizeSearchText(
        `${conversation.title} ${conversation.sourceFile} ${conversation.participants.map((item) => item.name).join(" ")}`,
      );
      const firstDate = parseBrazilianDate(conversation.firstMessageAt.split(" ")[0]);
      const matchesQuery = !normalizedQuery || searchableText.includes(normalizedQuery);
      const matchesParticipant =
        participant === "all" || conversation.participants.some((item) => item.name === participant);
      const matchesTag = tag === "all" || conversation.tags.includes(tag);
      const matchesFrom = !from || (firstDate && firstDate >= from);
      const matchesTo = !to || (firstDate && firstDate <= to);

      return matchesQuery && matchesParticipant && matchesTag && matchesFrom && matchesTo;
    });
  }, [conversations, fromDate, participant, query, tag, toDate]);

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Biblioteca"
        title="Conversas arquivadas"
        description="Pesquise, filtre e abra conversas importadas. Tags e participantes ja ficam estruturados para uma base SQLite local no futuro."
      />

      <Panel className="p-5">
        <div className="grid gap-3 lg:grid-cols-[1.4fr_1fr_1fr_0.8fr_0.8fr]">
          <label className="space-y-2">
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase text-br-silver">
              <Search size={14} />
              Busca
            </span>
            <TextInput
              placeholder="Titulo, arquivo ou participante"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
          <label className="space-y-2">
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase text-br-silver">
              <Filter size={14} />
              Participante
            </span>
            <Select value={participant} onChange={(event) => setParticipant(event.target.value)}>
              <option value="all">Todos</option>
              {participants.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </Select>
          </label>
          <label className="space-y-2">
            <span className="font-mono text-xs uppercase text-br-silver">Tag</span>
            <Select value={tag} onChange={(event) => setTag(event.target.value as TagId | "all")}>
              <option value="all">Todas</option>
              {TAGS.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </Select>
          </label>
          <label className="space-y-2">
            <span className="font-mono text-xs uppercase text-br-silver">De</span>
            <TextInput type="date" value={fromDate} onChange={(event) => setFromDate(event.target.value)} />
          </label>
          <label className="space-y-2">
            <span className="font-mono text-xs uppercase text-br-silver">Ate</span>
            <TextInput type="date" value={toDate} onChange={(event) => setToDate(event.target.value)} />
          </label>
        </div>
      </Panel>

      <ConversationList
        conversations={filteredConversations}
        onSelect={onSelectConversation}
        selectedId={selectedConversationId}
      />
    </div>
  );
};
