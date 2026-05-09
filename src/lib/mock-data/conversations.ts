import type { AttachmentType, Conversation, DashboardStats, Message, Participant } from "../../types/domain";
import type { MediaItem, WhatsAppArchiveImportResult } from "../../types/archive";

const buildParticipants = (messages: Message[]): Participant[] => {
  const counts = messages.reduce<Record<string, number>>((acc, message) => {
    acc[message.sender] = (acc[message.sender] ?? 0) + 1;
    return acc;
  }, {});

  return Object.entries(counts).map(([name, messageCount], index) => ({
    id: `participant-${index + 1}-${name.toLowerCase().replace(/\s+/g, "-")}`,
    name,
    messageCount,
  }));
};

export const mockConversations: Conversation[] = [];

const mapMediaTypeToAttachmentType = (mediaItem: MediaItem): AttachmentType =>
  mediaItem.type === "other" ? "unknown" : mediaItem.type;

const buildAttachments = (mediaItems: MediaItem[]) =>
  mediaItems.map((mediaItem) => ({
    catalogedAt: mediaItem.importedAt,
    id: mediaItem.id,
    name: mediaItem.originalFileName,
    status: "cataloged" as const,
    type: mapMediaTypeToAttachmentType(mediaItem),
  }));

export const buildDashboardStats = (conversations: Conversation[]): DashboardStats => {
  const participants = new Set<string>();

  conversations.forEach((conversation) => {
    conversation.participants.forEach((participant) => participants.add(participant.name));
  });

  return {
    totalConversations: conversations.length,
    totalMessages: conversations.reduce((total, conversation) => total + conversation.messages.length, 0),
    totalParticipants: participants.size,
    totalAttachments: conversations.reduce((total, conversation) => total + conversation.attachments.length, 0),
  };
};

export const createConversationFromMessages = (
  title: string,
  sourceFile: string,
  messages: Message[],
): Conversation => {
  const firstMessage = messages[0];
  const lastMessage = messages[messages.length - 1];

  return {
    id: `conv-${Date.now()}`,
    title,
    sourceFile,
    importedAt: new Date().toLocaleString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }),
    firstMessageAt: `${firstMessage?.date ?? "--/--/----"} ${firstMessage?.time ?? "--:--"}`,
    lastMessageAt: `${lastMessage?.date ?? "--/--/----"} ${lastMessage?.time ?? "--:--"}`,
    participants: buildParticipants(messages),
    messages,
    tags: [],
    attachments: [],
    notes: "Conversa importada manualmente pelo usuario no MVP local.",
  };
};

export const createConversationFromArchive = (result: WhatsAppArchiveImportResult): Conversation => {
  const mediaById = new Map(result.mediaItems.map((mediaItem) => [mediaItem.id, mediaItem]));
  const messages: Message[] = result.messages.map((message) => ({
    attachments: message.mediaIds
      .map((mediaId) => mediaById.get(mediaId))
      .filter((mediaItem): mediaItem is MediaItem => Boolean(mediaItem))
      .map((mediaItem) => ({
        catalogedAt: mediaItem.importedAt,
        id: mediaItem.id,
        name: mediaItem.originalFileName,
        status: "cataloged" as const,
        type: mapMediaTypeToAttachmentType(mediaItem),
      })),
    content: message.text,
    date: message.date,
    datetime: message.datetime,
    id: message.id,
    mediaIds: message.mediaIds,
    raw: message.rawLine,
    sender: message.sender,
    time: message.time,
    type: message.type,
  }));
  const firstMessage = messages[0];
  const lastMessage = messages[messages.length - 1];

  return {
    archive: result.archive,
    attachments: buildAttachments(result.mediaItems),
    firstMessageAt: `${firstMessage?.date ?? "--/--/----"} ${firstMessage?.time ?? "--:--"}`,
    id: result.archive.id,
    importedAt: new Date(result.archive.importedAt).toLocaleString("pt-BR", {
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      month: "2-digit",
      year: "numeric",
    }),
    importReport: result.report,
    lastMessageAt: `${lastMessage?.date ?? "--/--/----"} ${lastMessage?.time ?? "--:--"}`,
    mediaItems: result.mediaItems,
    messages,
    notes: "Conversa importada de ZIP oficial do WhatsApp com indice local de midias.",
    participants: buildParticipants(messages.filter((message) => message.type !== "system")),
    sourceFile: result.archive.originalZipName,
    tags: [],
    title: result.archive.title,
    vaultPath: result.archive.vaultPath,
  };
};
