import type { Conversation, DashboardStats, Message, Participant } from "../../types/domain";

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
