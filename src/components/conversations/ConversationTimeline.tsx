import { Fragment, useEffect, useMemo, useState } from "react";
import { CalendarDays, ChevronDown, Clock, Search } from "lucide-react";
import type { Conversation, Message } from "../../types/domain";
import { searchMessages } from "../../features/search/searchMessages";
import { getSenderNameColor } from "../../features/conversations/senderColors";
import { TagPill } from "../tags/TagPill";
import { Button } from "../ui/Button";
import { MediaPreview } from "./MediaPreview";
import { cn } from "../../lib/utils/cn";

interface ConversationTimelineProps {
  conversation: Conversation;
  query: string;
}

interface MonthGroup {
  key: string;
  label: string;
  dates: string[];
  messageCount: number;
  participantCount: number;
  sortValue: number;
}

const MONTH_NAMES = [
  "Janeiro",
  "Fevereiro",
  "Marco",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

const WEEKDAY_NAMES = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sab"];
const ALL_SENDERS = "__all_senders__";

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const parseDateParts = (date: string) => {
  const [day = 0, month = 0, year = 0] = date.split("/").map(Number);
  const dateValue = day && month && year ? new Date(year, month - 1, day) : null;

  return {
    day,
    month,
    year,
    dateValue,
    monthKey: year && month ? `${year}-${String(month).padStart(2, "0")}` : "sem-data",
    sortValue: dateValue ? dateValue.getTime() : 0,
  };
};

const formatMonthLabel = (date: string) => {
  const parts = parseDateParts(date);
  const monthName = MONTH_NAMES[parts.month - 1] ?? "Sem data";

  return parts.year ? `${monthName} ${parts.year}` : monthName;
};

const formatDayLabel = (date: string) => {
  const parts = parseDateParts(date);
  const weekday = parts.dateValue ? WEEKDAY_NAMES[parts.dateValue.getDay()] : "Dia";

  return {
    dayNumber: parts.day ? String(parts.day).padStart(2, "0") : "--",
    weekday,
  };
};

const HighlightedText = ({ text, query }: { text: string; query: string }) => {
  if (!query.trim()) {
    return <>{text}</>;
  }

  const parts = text.split(new RegExp(`(${escapeRegExp(query)})`, "gi"));

  return (
    <>
      {parts.map((part, index) =>
        part.toLowerCase() === query.toLowerCase() ? (
          <mark key={`${part}-${index}`} className="rounded bg-br-green px-1 text-br-black">
            {part}
          </mark>
        ) : (
          <Fragment key={`${part}-${index}`}>{part}</Fragment>
        ),
      )}
    </>
  );
};

const groupByDate = (messages: Message[]) =>
  messages.reduce<Record<string, Message[]>>((acc, message) => {
    acc[message.date] = acc[message.date] ?? [];
    acc[message.date].push(message);
    return acc;
  }, {});

const getUniqueSenders = (messages: Message[]) =>
  Array.from(new Set(messages.map((message) => message.sender))).sort((left, right) =>
    left.localeCompare(right, "pt-BR"),
  );

const buildMonthGroups = (groupedMessages: Record<string, Message[]>): MonthGroup[] => {
  const sortedDates = Object.keys(groupedMessages).sort(
    (left, right) => parseDateParts(left).sortValue - parseDateParts(right).sortValue,
  );
  const groups = new Map<string, MonthGroup & { participants: Set<string> }>();

  sortedDates.forEach((date) => {
    const dateParts = parseDateParts(date);
    const existingGroup =
      groups.get(dateParts.monthKey) ??
      ({
        key: dateParts.monthKey,
        label: formatMonthLabel(date),
        dates: [],
        messageCount: 0,
        participantCount: 0,
        sortValue: dateParts.sortValue,
        participants: new Set<string>(),
      } satisfies MonthGroup & { participants: Set<string> });

    existingGroup.dates.push(date);
    existingGroup.messageCount += groupedMessages[date].length;
    groupedMessages[date].forEach((message) => existingGroup.participants.add(message.sender));
    existingGroup.participantCount = existingGroup.participants.size;

    groups.set(dateParts.monthKey, existingGroup);
  });

  return Array.from(groups.values())
    .map(({ participants: _participants, ...group }) => group)
    .sort((left, right) => left.sortValue - right.sortValue);
};

export const ConversationTimeline = ({ conversation, query }: ConversationTimelineProps) => {
  const mediaById = useMemo(
    () => new Map((conversation.mediaItems ?? []).map((mediaItem) => [mediaItem.id, mediaItem])),
    [conversation.mediaItems],
  );
  const filteredMessages = useMemo(
    () => searchMessages(conversation.messages, query),
    [conversation.messages, query],
  );
  const groupedMessages = useMemo(() => groupByDate(filteredMessages), [filteredMessages]);
  const monthGroups = useMemo(() => buildMonthGroups(groupedMessages), [groupedMessages]);
  const dates = useMemo(() => monthGroups.flatMap((monthGroup) => monthGroup.dates), [monthGroups]);
  const monthKeys = useMemo(() => monthGroups.map((monthGroup) => monthGroup.key), [monthGroups]);
  const [openMonths, setOpenMonths] = useState<Set<string>>(() => new Set());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedSender, setSelectedSender] = useState(ALL_SENDERS);
  const [openSenderMenuDate, setOpenSenderMenuDate] = useState<string | null>(null);

  useEffect(() => {
    const shouldOpenSearchResults = Boolean(query.trim());
    setOpenMonths(shouldOpenSearchResults ? new Set(monthKeys) : new Set());
    setSelectedDate(null);
    setSelectedSender(ALL_SENDERS);
    setOpenSenderMenuDate(null);
  }, [conversation.id, monthKeys, query]);

  useEffect(() => {
    setSelectedSender(ALL_SENDERS);
    setOpenSenderMenuDate(null);
  }, [selectedDate]);

  const toggleMonth = (monthGroup: MonthGroup) => {
    setOpenMonths((currentMonths) => {
      const nextMonths = new Set(currentMonths);
      const isOpen = nextMonths.has(monthGroup.key);

      if (isOpen) {
        nextMonths.delete(monthGroup.key);
        setSelectedDate((currentDate) =>
          currentDate && monthGroup.dates.includes(currentDate) ? null : currentDate,
        );
      } else {
        nextMonths.add(monthGroup.key);
      }

      return nextMonths;
    });
  };

  const toggleDate = (date: string) => {
    setSelectedDate((currentDate) => (currentDate === date ? null : date));
  };

  const openAll = () => {
    setOpenMonths(new Set(monthKeys));
  };

  const closeAll = () => {
    setOpenMonths(new Set());
    setSelectedDate(null);
    setSelectedSender(ALL_SENDERS);
    setOpenSenderMenuDate(null);
  };

  if (filteredMessages.length === 0) {
    return (
      <div className="rounded-lg border border-white/10 bg-br-black/45 p-8 text-center text-sm text-br-silver">
        Nenhuma mensagem encontrada para a busca atual.
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-white/10 bg-br-black/35 p-3">
        <p className="text-sm text-br-silver">
          {monthGroups.length} mes(es), {dates.length} dia(s) e {filteredMessages.length} mensagem(ns) nesta visualizacao.
        </p>
        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant="ghost" onClick={openAll}>
            Abrir meses
          </Button>
          <Button size="sm" variant="ghost" onClick={closeAll}>
            Fechar meses
          </Button>
        </div>
      </div>

      <div className="grid min-w-0 gap-5">
        {monthGroups.map((monthGroup) => {
          const isMonthOpen = openMonths.has(monthGroup.key);
          const openMonthDates =
            selectedDate && monthGroup.dates.includes(selectedDate) ? [selectedDate] : [];

          return (
            <section
              key={monthGroup.key}
              className="min-w-0 rounded-lg border border-white/10 bg-br-graphite/82 shadow-panel"
            >
              <button
                className="relative flex w-full flex-col gap-4 overflow-hidden border-b border-white/10 bg-br-black/40 p-5 text-left transition hover:bg-br-green/5 focus:outline-none focus:ring-2 focus:ring-br-green/70 lg:flex-row lg:items-center lg:justify-between"
                type="button"
                aria-expanded={isMonthOpen}
                onClick={() => toggleMonth(monthGroup)}
              >
                <span className="absolute inset-x-0 top-0 h-px bg-green-line opacity-80" />
                <span className="flex items-start gap-4">
                  <span className="grid h-14 w-14 place-items-center rounded-md border border-br-green/30 bg-br-green/10 text-br-green shadow-green">
                    <CalendarDays size={28} />
                  </span>
                  <span>
                    <span className="font-mono text-xs uppercase text-br-green">Calendario mensal</span>
                    <span className="mt-1 block font-display text-3xl font-semibold text-br-white">
                      {monthGroup.label}
                    </span>
                  </span>
                </span>
                <span className="flex flex-wrap items-center gap-3 text-sm text-br-silver">
                  <span className="rounded-md border border-white/10 bg-br-black/55 px-3 py-2">
                    {monthGroup.dates.length} dia(s)
                  </span>
                  <span className="rounded-md border border-white/10 bg-br-black/55 px-3 py-2">
                    {monthGroup.messageCount} mensagem(ns)
                  </span>
                  <span className="rounded-md border border-white/10 bg-br-black/55 px-3 py-2">
                    {monthGroup.participantCount} participante(s)
                  </span>
                  <ChevronDown className={cn("text-br-green transition", isMonthOpen && "rotate-180")} size={22} />
                </span>
              </button>

              {isMonthOpen && (
                <div className="min-w-0 space-y-5 p-5">
                  <div className="grid min-w-0 gap-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
                    {monthGroup.dates.map((date) => {
                      const dayLabel = formatDayLabel(date);
                      const dayMessages = groupedMessages[date];
                      const isDayOpen = selectedDate === date;

                      return (
                        <button
                          key={date}
                          className={cn(
                            "rounded-md border p-3 text-left transition focus:outline-none focus:ring-2 focus:ring-br-green/70",
                            isDayOpen
                              ? "border-br-green/50 bg-br-green/10 shadow-green"
                              : "border-white/10 bg-br-black/45 hover:border-br-green/35 hover:bg-br-vault/70",
                          )}
                          type="button"
                          aria-expanded={isDayOpen}
                          onClick={() => toggleDate(date)}
                        >
                          <span className="flex items-start justify-between gap-3">
                            <span>
                              <span className="font-mono text-xs uppercase text-br-silver">{dayLabel.weekday}</span>
                              <span className="mt-1 block font-display text-2xl font-semibold text-br-white">
                                {dayLabel.dayNumber}
                              </span>
                            </span>
                            <ChevronDown
                              className={cn("mt-1 text-br-green transition", isDayOpen && "rotate-180")}
                              size={19}
                            />
                          </span>
                          <span className="mt-3 block text-xs text-br-silver">
                            {dayMessages.length} mensagem(ns)
                          </span>
                          <span className="mt-1 block text-xs text-br-silver/70">
                            {new Set(dayMessages.map((message) => message.sender)).size} participante(s)
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {openMonthDates.length > 0 && (
                    <div className="min-w-0 space-y-4">
                      {openMonthDates.map((date) => {
                        const dayLabel = formatDayLabel(date);
                        const dayMessages = groupedMessages[date];
                        const daySenders = getUniqueSenders(dayMessages);
                        const senderMessageCounts = new Map<string, number>();
                        dayMessages.forEach((message) => {
                          senderMessageCounts.set(
                            message.sender,
                            (senderMessageCounts.get(message.sender) ?? 0) + 1,
                          );
                        });
                        const visibleDayMessages =
                          selectedSender === ALL_SENDERS
                            ? dayMessages
                            : dayMessages.filter((message) => message.sender === selectedSender);
                        const isSenderFilterActive = selectedSender !== ALL_SENDERS;
                        const selectedSenderLabel =
                          selectedSender === ALL_SENDERS ? "Todos os participantes" : selectedSender;
                        const isSenderMenuOpen = openSenderMenuDate === date;

                        return (
                          <section key={date} className="min-w-0 rounded-lg border border-white/10 bg-br-black/40">
                            <div className="flex flex-col gap-4 border-b border-white/10 p-4 lg:flex-row lg:items-center lg:justify-between">
                              <div>
                                <p className="font-mono text-xs uppercase text-br-green">
                                  {dayLabel.weekday} · {date}
                                </p>
                                <h3 className="mt-1 font-display text-xl font-semibold text-br-white">
                                  Conversa do dia
                                </h3>
                              </div>
                              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between lg:justify-end">
                                <div className="relative flex min-w-64 flex-col gap-1">
                                  <span className="font-mono text-[0.68rem] uppercase text-br-green">Participante</span>
                                  <button
                                    className="flex h-10 min-w-64 items-center justify-between gap-3 rounded-md border border-white/10 bg-br-black/35 px-3 text-left text-sm text-br-white outline-none backdrop-blur transition hover:border-br-green/35 hover:bg-br-green/10 focus:border-br-green/70 focus:ring-2 focus:ring-br-green/20"
                                    type="button"
                                    aria-expanded={isSenderMenuOpen}
                                    aria-haspopup="listbox"
                                    aria-controls={`sender-menu-${date}`}
                                    onClick={() => setOpenSenderMenuDate(isSenderMenuOpen ? null : date)}
                                  >
                                    <span
                                      className="truncate"
                                      style={
                                        isSenderFilterActive ? { color: getSenderNameColor(selectedSender) } : undefined
                                      }
                                    >
                                      {selectedSenderLabel}
                                    </span>
                                    <ChevronDown
                                      className={cn("shrink-0 text-br-green transition", isSenderMenuOpen && "rotate-180")}
                                      size={17}
                                    />
                                  </button>

                                  {isSenderMenuOpen && (
                                    <div
                                      id={`sender-menu-${date}`}
                                      className="absolute right-0 top-full z-40 mt-2 max-h-72 w-full min-w-72 overflow-y-auto rounded-md border border-br-green/25 bg-br-black/80 p-1 shadow-green backdrop-blur-xl"
                                      role="listbox"
                                    >
                                      <button
                                        className={cn(
                                          "flex w-full items-center justify-between gap-3 rounded px-3 py-2 text-left text-sm transition",
                                          selectedSender === ALL_SENDERS
                                            ? "bg-br-green/15 text-br-white"
                                            : "text-br-silver hover:bg-br-green/10 hover:text-br-white",
                                        )}
                                        type="button"
                                        role="option"
                                        aria-selected={selectedSender === ALL_SENDERS}
                                        onClick={() => {
                                          setSelectedSender(ALL_SENDERS);
                                          setOpenSenderMenuDate(null);
                                        }}
                                      >
                                        <span className="truncate">Todos os participantes</span>
                                        <span className="font-mono text-xs text-br-silver">{dayMessages.length}</span>
                                      </button>

                                      {daySenders.map((sender) => (
                                        <button
                                          key={sender}
                                          className={cn(
                                            "flex w-full items-center justify-between gap-3 rounded px-3 py-2 text-left text-sm transition",
                                            selectedSender === sender
                                              ? "bg-br-green/15"
                                              : "hover:bg-br-green/10",
                                          )}
                                          type="button"
                                          role="option"
                                          aria-selected={selectedSender === sender}
                                          onClick={() => {
                                            setSelectedSender(sender);
                                            setOpenSenderMenuDate(null);
                                          }}
                                        >
                                          <span className="truncate" style={{ color: getSenderNameColor(sender) }}>
                                            {sender}
                                          </span>
                                          <span className="font-mono text-xs text-br-silver">
                                            {senderMessageCounts.get(sender)}
                                          </span>
                                        </button>
                                      ))}
                                    </div>
                                  )}
                                </div>
                                <span className="rounded-md border border-white/10 bg-br-black/55 px-3 py-2 text-sm text-br-silver">
                                  {visibleDayMessages.length}
                                  {isSenderFilterActive ? ` de ${dayMessages.length}` : ""} mensagem(ns)
                                </span>
                              </div>
                            </div>

                            <div className="min-w-0 space-y-3 p-4">
                              {visibleDayMessages.map((message) => (
                                <article
                                  key={message.id}
                                  className="min-w-0 rounded-lg border border-white/10 bg-br-black/45 p-4"
                                >
                                  <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                                    <div className="min-w-0">
                                      <h4
                                        className="break-anywhere font-display text-base font-semibold"
                                        style={{ color: getSenderNameColor(message.sender) }}
                                      >
                                        <HighlightedText text={message.sender} query={query} />
                                      </h4>
                                      <p className="mt-1 inline-flex items-center gap-2 font-mono text-xs text-br-silver">
                                        <Clock size={13} />
                                        {message.time}
                                      </p>
                                    </div>
                                    {message.tags && (
                                      <div className="flex flex-wrap gap-2">
                                        {message.tags.map((tagId) => (
                                          <TagPill key={tagId} tagId={tagId} compact />
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                  <p className="break-anywhere mt-4 max-w-full whitespace-pre-wrap text-sm leading-7 text-br-white/88">
                                    <HighlightedText text={message.content} query={query} />
                                  </p>
                                  {message.mediaIds && message.mediaIds.length > 0 && (
                                    <div className="mt-4 grid gap-3 lg:grid-cols-2">
                                      {message.mediaIds.map((mediaId) => {
                                        const mediaItem = mediaById.get(mediaId);

                                        return mediaItem ? <MediaPreview key={mediaId} mediaItem={mediaItem} /> : null;
                                      })}
                                    </div>
                                  )}
                                </article>
                              ))}
                            </div>
                          </section>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </section>
          );
        })}
      </div>

      {query && (
        <p className="inline-flex items-center gap-2 rounded-md border border-br-green/20 bg-br-green/10 px-3 py-2 text-sm text-br-silver">
          <Search size={15} />
          {filteredMessages.length} resultado(s) dentro de {conversation.title}.
        </p>
      )}
    </div>
  );
};
