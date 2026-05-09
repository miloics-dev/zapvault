import { getBaseName, stripFileExtension } from "../lib/utils/file";
import type { MediaType, WhatsAppArchiveImportResult } from "../types/archive";

export interface StoredFileRecord {
  objectUrl?: string;
  size: number;
  storedFileName: string;
  storagePath: string;
}

export interface SaveMediaInput {
  blob: Blob;
  conversationId: string;
  folder: "images" | "videos" | "audio" | "documents" | "other";
  mediaType: MediaType;
  originalFileName: string;
}

export interface StorageService {
  createConversationVault(conversationId: string): Promise<string>;
  saveChatText(conversationId: string, originalFileName: string, text: string): Promise<StoredFileRecord>;
  saveMedia(input: SaveMediaInput): Promise<StoredFileRecord>;
  saveArchiveIndex(conversationId: string, archive: WhatsAppArchiveImportResult): Promise<StoredFileRecord>;
}

interface VaultFileRecord {
  blob: Blob;
  importedAt: string;
  mimeType: string;
  originalFileName: string;
  path: string;
  size: number;
}

const DB_NAME = "zapvault-vault";
const DB_VERSION = 1;
const FILE_STORE = "files";
const ARCHIVE_STORE = "archives";

const canUseIndexedDb = () => typeof indexedDB !== "undefined";

const openVaultDb = () =>
  new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const database = request.result;

      if (!database.objectStoreNames.contains(FILE_STORE)) {
        database.createObjectStore(FILE_STORE, { keyPath: "path" });
      }

      if (!database.objectStoreNames.contains(ARCHIVE_STORE)) {
        database.createObjectStore(ARCHIVE_STORE, { keyPath: "conversationId" });
      }
    };

    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
  });

const putRecord = async (storeName: string, value: unknown) => {
  if (!canUseIndexedDb()) {
    return;
  }

  const database = await openVaultDb();

  await new Promise<void>((resolve, reject) => {
    const transaction = database.transaction(storeName, "readwrite");
    transaction.objectStore(storeName).put(value);
    transaction.oncomplete = () => {
      database.close();
      resolve();
    };
    transaction.onerror = () => {
      const error = transaction.error;
      database.close();
      reject(error);
    };
  });
};

const createObjectUrl = (blob: Blob, storagePath: string) => {
  if (typeof URL !== "undefined" && typeof URL.createObjectURL === "function") {
    return URL.createObjectURL(blob);
  }

  return `vault://${storagePath}`;
};

const sanitizeFileName = (fileName: string) =>
  getBaseName(fileName)
    .normalize("NFKD")
    .replace(/[<>:"/\\|?*\u0000-\u001f]/g, "-")
    .replace(/\s+/g, " ")
    .trim() || "arquivo";

export class BrowserVaultStorageService implements StorageService {
  private usedPaths = new Set<string>();
  private memoryFiles = new Map<string, VaultFileRecord>();
  private memoryArchives = new Map<string, WhatsAppArchiveImportResult>();

  async createConversationVault(conversationId: string) {
    return `/vault/conversations/${conversationId}`;
  }

  async saveChatText(conversationId: string, originalFileName: string, text: string) {
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const storedFileName = await this.createUniqueFileName(
      `/vault/conversations/${conversationId}`,
      sanitizeFileName(originalFileName),
    );
    const storagePath = `/vault/conversations/${conversationId}/${storedFileName}`;

    await this.putFile(storagePath, {
      blob,
      importedAt: new Date().toISOString(),
      mimeType: "text/plain",
      originalFileName,
      path: storagePath,
      size: blob.size,
    });

    return {
      objectUrl: createObjectUrl(blob, storagePath),
      size: blob.size,
      storedFileName,
      storagePath,
    };
  }

  async saveMedia(input: SaveMediaInput) {
    const basePath = `/vault/conversations/${input.conversationId}/media/${input.folder}`;
    const storedFileName = await this.createUniqueFileName(basePath, sanitizeFileName(input.originalFileName));
    const storagePath = `${basePath}/${storedFileName}`;

    await this.putFile(storagePath, {
      blob: input.blob,
      importedAt: new Date().toISOString(),
      mimeType: input.blob.type,
      originalFileName: input.originalFileName,
      path: storagePath,
      size: input.blob.size,
    });

    return {
      objectUrl: createObjectUrl(input.blob, storagePath),
      size: input.blob.size,
      storedFileName,
      storagePath,
    };
  }

  async saveArchiveIndex(conversationId: string, archive: WhatsAppArchiveImportResult) {
    const { originalChatText: _originalChatText, ...archiveIndex } = archive;
    const archiveJson = JSON.stringify(archiveIndex, null, 2);
    const blob = new Blob([archiveJson], { type: "application/json;charset=utf-8" });
    const storedFileName = "archive.json";
    const storagePath = `/vault/conversations/${conversationId}/${storedFileName}`;

    this.memoryArchives.set(conversationId, archive);
    await putRecord(ARCHIVE_STORE, { archive, conversationId, importedAt: new Date().toISOString() });
    await this.putFile(storagePath, {
      blob,
      importedAt: new Date().toISOString(),
      mimeType: "application/json",
      originalFileName: storedFileName,
      path: storagePath,
      size: blob.size,
    });

    return {
      objectUrl: createObjectUrl(blob, storagePath),
      size: blob.size,
      storedFileName,
      storagePath,
    };
  }

  private async putFile(path: string, record: VaultFileRecord) {
    this.memoryFiles.set(path, record);
    await putRecord(FILE_STORE, record);
  }

  private async createUniqueFileName(basePath: string, originalFileName: string) {
    const cleanName = sanitizeFileName(originalFileName);
    const extensionMatch = cleanName.match(/(\.[^.]+)$/);
    const extension = extensionMatch?.[1] ?? "";
    const nameWithoutExtension = stripFileExtension(cleanName);
    let candidate = cleanName;
    let counter = 1;

    while (this.usedPaths.has(`${basePath}/${candidate}`)) {
      candidate = `${nameWithoutExtension}-${counter}${extension}`;
      counter += 1;
    }

    this.usedPaths.add(`${basePath}/${candidate}`);
    return candidate;
  }
}

export const vaultStorageService = new BrowserVaultStorageService();
