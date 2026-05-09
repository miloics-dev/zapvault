export type ArchiveSource = "whatsapp";

export type MediaType = "image" | "video" | "audio" | "document" | "other";

export type ArchiveMessageType =
  | "text"
  | "image"
  | "video"
  | "audio"
  | "document"
  | "system"
  | "unknown";

export interface ConversationArchive {
  id: string;
  title: string;
  source: ArchiveSource;
  importedAt: string;
  originalZipName: string;
  chatFileName: string;
  messageCount: number;
  mediaCount: number;
  imageCount: number;
  videoCount: number;
  audioCount: number;
  documentCount: number;
  otherCount: number;
  totalSize: number;
  vaultPath: string;
}

export interface ArchiveMessage {
  id: string;
  conversationId: string;
  datetime: string;
  date: string;
  time: string;
  sender: string;
  text: string;
  rawLine: string;
  mediaIds: string[];
  type: ArchiveMessageType;
}

export interface MediaItem {
  id: string;
  conversationId: string;
  originalFileName: string;
  storedFileName: string;
  type: MediaType;
  mimeType: string;
  size: number;
  storagePath: string;
  importedAt: string;
  objectUrl?: string;
}

export interface ImportReport {
  filesProcessed: string[];
  filesIgnored: string[];
  errors: string[];
  warnings: string[];
  unlinkedMediaIds: string[];
}

export interface WhatsAppArchiveImportResult {
  archive: ConversationArchive;
  messages: ArchiveMessage[];
  mediaItems: MediaItem[];
  report: ImportReport;
  originalChatText: string;
}

export type ImportStage =
  | "idle"
  | "reading_zip"
  | "extracting_media"
  | "processing_messages"
  | "saving_archive"
  | "complete"
  | "error";

export interface ImportProgressState {
  stage: ImportStage;
  label: string;
  processedFiles?: number;
  totalFiles?: number;
}
