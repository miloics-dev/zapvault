import JSZip, { type JSZipObject } from "jszip";
import { getBaseName, isZipFile, stripFileExtension } from "../lib/utils/file";
import { classifyMediaFile } from "./mediaClassifier";
import { linkMediaToMessages, parseWhatsAppChat } from "./whatsappChatParser";
import { vaultStorageService, type StorageService } from "./storageService";
import type {
  ConversationArchive,
  ImportProgressState,
  ImportReport,
  MediaItem,
  WhatsAppArchiveImportResult,
} from "../types/archive";

interface ImportOptions {
  now?: Date;
  onProgress?: (progress: ImportProgressState) => void;
  storage?: StorageService;
}

const CHAT_FILE_HINTS = ["_chat.txt", "chat.txt", "whatsapp chat", "conversa", "conversation"];

const createInternalId = (prefix: string) => {
  const randomId =
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

  return `${prefix}-${randomId}`;
};

const normalizePath = (path: string) => path.replace(/\\/g, "/");

const isSystemZipArtifact = (entry: JSZipObject) => {
  const normalizedName = normalizePath(entry.name);
  const baseName = getBaseName(normalizedName);

  return normalizedName.startsWith("__MACOSX/") || baseName.startsWith("._") || baseName === ".DS_Store";
};

const isTxtEntry = (entry: JSZipObject) => getBaseName(entry.name).toLowerCase().endsWith(".txt");

const chooseChatEntry = (entries: JSZipObject[]) => {
  const textEntries = entries.filter((entry) => !entry.dir && !isSystemZipArtifact(entry) && isTxtEntry(entry));

  if (textEntries.length === 0) {
    return undefined;
  }

  const hintedEntry = textEntries.find((entry) => {
    const normalizedName = normalizePath(entry.name).toLowerCase();
    const baseName = getBaseName(normalizedName);

    return CHAT_FILE_HINTS.some((hint) => baseName === hint || normalizedName.includes(hint));
  });

  if (hintedEntry) {
    return hintedEntry;
  }

  const rootTextEntry = textEntries.find((entry) => !normalizePath(entry.name).includes("/"));

  if (rootTextEntry) {
    return rootTextEntry;
  }

  return textEntries[0];
};

const countMedia = (mediaItems: MediaItem[]) => ({
  audioCount: mediaItems.filter((item) => item.type === "audio").length,
  documentCount: mediaItems.filter((item) => item.type === "document").length,
  imageCount: mediaItems.filter((item) => item.type === "image").length,
  otherCount: mediaItems.filter((item) => item.type === "other").length,
  videoCount: mediaItems.filter((item) => item.type === "video").length,
});

const toProgressLabel = (progress: ImportProgressState) => progress.label;

const reportProgress = (onProgress: ImportOptions["onProgress"], progress: ImportProgressState) => {
  onProgress?.({
    ...progress,
    label: toProgressLabel(progress),
  });
};

export const importWhatsAppZip = async (
  file: File,
  { now = new Date(), onProgress, storage = vaultStorageService }: ImportOptions = {},
): Promise<WhatsAppArchiveImportResult> => {
  if (!isZipFile(file)) {
    throw new Error("Envie um arquivo .zip exportado pelo WhatsApp com a opcao Incluir midia.");
  }

  reportProgress(onProgress, {
    label: "Lendo arquivo ZIP localmente...",
    stage: "reading_zip",
  });

  let zip: JSZip;

  try {
    zip = await JSZip.loadAsync(await file.arrayBuffer());
  } catch {
    throw new Error("Nao foi possivel abrir o .zip. Confirme se o arquivo nao esta corrompido.");
  }

  const allEntries = Object.values(zip.files);
  const usableEntries = allEntries.filter((entry) => !entry.dir);
  const chatEntry = chooseChatEntry(usableEntries);

  if (!chatEntry) {
    throw new Error("Nao encontramos o arquivo .txt da conversa dentro do ZIP.");
  }

  const conversationId = createInternalId("conversation");
  const importedAt = now.toISOString();
  const vaultPath = await storage.createConversationVault(conversationId);
  const report: ImportReport = {
    errors: [],
    filesIgnored: [],
    filesProcessed: [],
    unlinkedMediaIds: [],
    warnings: [],
  };

  const ignoredSystemArtifacts = usableEntries.filter(isSystemZipArtifact);
  ignoredSystemArtifacts.forEach((entry) => report.filesIgnored.push(entry.name));

  const chatText = await chatEntry.async("string");
  const chatFileName = getBaseName(chatEntry.name);
  await storage.saveChatText(conversationId, chatFileName, chatText);
  report.filesProcessed.push(chatEntry.name);

  const mediaEntries = usableEntries.filter((entry) => entry.name !== chatEntry.name && !isSystemZipArtifact(entry));
  const mediaItems: MediaItem[] = [];

  reportProgress(onProgress, {
    label: "Extraindo e classificando midias do ZIP...",
    processedFiles: 0,
    stage: "extracting_media",
    totalFiles: mediaEntries.length,
  });

  for (const [index, entry] of mediaEntries.entries()) {
    const originalFileName = getBaseName(entry.name);

    try {
      const classification = classifyMediaFile(originalFileName);
      const arrayBuffer = await entry.async("arraybuffer");
      const blob = new Blob([arrayBuffer], { type: classification.mimeType });
      const storedFile = await storage.saveMedia({
        blob,
        conversationId,
        folder: classification.folder,
        mediaType: classification.type,
        originalFileName,
      });

      mediaItems.push({
        conversationId,
        id: createInternalId("media"),
        importedAt,
        mimeType: classification.mimeType,
        originalFileName,
        size: blob.size,
        storagePath: storedFile.storagePath,
        storedFileName: storedFile.storedFileName,
        type: classification.type,
        objectUrl: storedFile.objectUrl,
      });
      report.filesProcessed.push(entry.name);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Erro desconhecido";
      report.errors.push(`Falha ao ler ${entry.name}: ${message}`);
      report.filesIgnored.push(entry.name);
    }

    reportProgress(onProgress, {
      label: "Extraindo e classificando midias do ZIP...",
      processedFiles: index + 1,
      stage: "extracting_media",
      totalFiles: mediaEntries.length,
    });
  }

  if (report.errors.length > 0) {
    report.warnings.push(`${report.errors.length} arquivo(s) nao puderam ser lidos e foram ignorados.`);
  }

  if (mediaItems.length === 0) {
    report.warnings.push("O ZIP nao possui midias ou documentos alem do arquivo de conversa.");
  }

  reportProgress(onProgress, {
    label: "Processando mensagens e vinculando midias...",
    stage: "processing_messages",
  });

  const parsedMessages = parseWhatsAppChat(chatText);
  const messages = linkMediaToMessages(parsedMessages, mediaItems, conversationId);

  if (messages.length === 0) {
    report.warnings.push("O arquivo .txt foi encontrado, mas nenhuma mensagem foi reconhecida pelo parser.");
  }

  const linkedMediaIds = new Set(messages.flatMap((message) => message.mediaIds));
  report.unlinkedMediaIds = mediaItems
    .filter((mediaItem) => !linkedMediaIds.has(mediaItem.id))
    .map((mediaItem) => mediaItem.id);

  if (report.unlinkedMediaIds.length > 0) {
    report.warnings.push(
      `${report.unlinkedMediaIds.length} midia(s) foram arquivadas sem vinculo direto com mensagens.`,
    );
  }

  const counts = countMedia(mediaItems);
  const archive: ConversationArchive = {
    ...counts,
    chatFileName,
    id: conversationId,
    importedAt,
    mediaCount: mediaItems.length,
    messageCount: messages.length,
    originalZipName: file.name,
    source: "whatsapp",
    title: stripFileExtension(file.name),
    totalSize: file.size,
    vaultPath,
  };

  const result: WhatsAppArchiveImportResult = {
    archive,
    mediaItems,
    messages,
    originalChatText: chatText,
    report,
  };

  reportProgress(onProgress, {
    label: "Salvando indice local do cofre...",
    stage: "saving_archive",
  });

  await storage.saveArchiveIndex(conversationId, result);

  reportProgress(onProgress, {
    label: "Importacao concluida.",
    processedFiles: report.filesProcessed.length,
    stage: "complete",
    totalFiles: usableEntries.length,
  });

  return result;
};
