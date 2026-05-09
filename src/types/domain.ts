import type { ArchiveMessageType, ConversationArchive, ImportReport, MediaItem } from "./archive";

export type AttachmentType = "image" | "video" | "audio" | "document" | "link" | "unknown";

export type ExportFormat = "pdf" | "csv" | "html" | "summary";

export type TagId =
  | "contrato"
  | "cliente"
  | "financeiro"
  | "pendente"
  | "importante"
  | "pessoal"
  | "trabalho";

export interface Tag {
  id: TagId;
  label: string;
  description: string;
  accent: string;
}

export interface Attachment {
  id: string;
  name: string;
  type: AttachmentType;
  catalogedAt: string;
  status: "cataloged" | "pending-import";
}

export interface Participant {
  id: string;
  name: string;
  messageCount: number;
}

export interface Message {
  id: string;
  date: string;
  time: string;
  sender: string;
  content: string;
  raw: string;
  datetime?: string;
  mediaIds?: string[];
  type?: ArchiveMessageType;
  tags?: TagId[];
  attachments?: Attachment[];
}

export interface Conversation {
  id: string;
  title: string;
  sourceFile: string;
  importedAt: string;
  firstMessageAt: string;
  lastMessageAt: string;
  participants: Participant[];
  messages: Message[];
  tags: TagId[];
  attachments: Attachment[];
  archive?: ConversationArchive;
  mediaItems?: MediaItem[];
  importReport?: ImportReport;
  vaultPath?: string;
  notes?: string;
}

export interface DashboardStats {
  totalConversations: number;
  totalMessages: number;
  totalParticipants: number;
  totalAttachments: number;
}
