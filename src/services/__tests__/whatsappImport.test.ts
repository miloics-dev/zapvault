import { describe, expect, it } from "vitest";
import JSZip from "jszip";
import { parseWhatsAppChat } from "../whatsappChatParser";
import { importWhatsAppZip } from "../whatsappZipImporter";
import type { StorageService } from "../storageService";

const createTestStorage = (): StorageService => ({
  async createConversationVault(conversationId) {
    return `/vault/conversations/${conversationId}`;
  },
  async saveArchiveIndex(conversationId) {
    return {
      objectUrl: `blob:test-${conversationId}-archive`,
      size: 12,
      storagePath: `/vault/conversations/${conversationId}/archive.json`,
      storedFileName: "archive.json",
    };
  },
  async saveChatText(conversationId, originalFileName, text) {
    return {
      objectUrl: `blob:test-${conversationId}-chat`,
      size: text.length,
      storagePath: `/vault/conversations/${conversationId}/${originalFileName}`,
      storedFileName: originalFileName,
    };
  },
  async saveMedia({ blob, conversationId, folder, originalFileName }) {
    return {
      objectUrl: `blob:test-${conversationId}-${originalFileName}`,
      size: blob.size,
      storagePath: `/vault/conversations/${conversationId}/media/${folder}/${originalFileName}`,
      storedFileName: originalFileName,
    };
  },
});

const createZipFile = async (files: Record<string, string | Uint8Array>, name = "grupo-whatsapp.zip") => {
  const zip = new JSZip();

  Object.entries(files).forEach(([path, content]) => {
    zip.file(path, content);
  });

  const blob = await zip.generateAsync({ type: "blob" });
  return new File([blob], name, { type: "application/zip" });
};

describe("whatsapp chat parser", () => {
  it("parseia formatos comuns, sistema e mensagens multilinha", () => {
    const parsed = parseWhatsAppChat(
      [
        "12/05/2026, 10:20 - Ana: Ola",
        "continuacao da mensagem",
        "[12/05/2026, 10:21:04] Bruno: Resposta",
        "12/05/2026 10:22 - As mensagens e chamadas sao protegidas com a criptografia de ponta a ponta.",
      ].join("\n"),
    );

    expect(parsed).toHaveLength(3);
    expect(parsed[0]).toMatchObject({
      date: "12/05/2026",
      sender: "Ana",
      text: "Ola\ncontinuacao da mensagem",
      time: "10:20",
      type: "text",
    });
    expect(parsed[1]).toMatchObject({ sender: "Bruno", time: "10:21:04" });
    expect(parsed[2]).toMatchObject({ sender: "Sistema", type: "system" });
  });
});

describe("whatsapp zip importer", () => {
  it("importa ZIP com apenas texto e gera aviso de ausencia de midia", async () => {
    const file = await createZipFile({
      "_chat.txt": "12/05/2026, 10:20 - Ana: Backup sem midia",
    });

    const result = await importWhatsAppZip(file, { storage: createTestStorage() });

    expect(result.archive.messageCount).toBe(1);
    expect(result.archive.mediaCount).toBe(0);
    expect(result.report.warnings).toContain("O ZIP nao possui midias ou documentos alem do arquivo de conversa.");
  });

  it("classifica imagens, videos, audios e documentos do ZIP", async () => {
    const file = await createZipFile({
      "_chat.txt": [
        "12/05/2026, 10:20 - Ana: IMG-20260512-WA0001.jpg",
        "12/05/2026, 10:21 - Bruno: PTT-20260512-WA0002.opus",
        "12/05/2026, 10:22 - Ana: video VID-20260512-WA0003.mp4",
      ].join("\n"),
      "IMG-20260512-WA0001.jpg": new Uint8Array([1, 2, 3]),
      "PTT-20260512-WA0002.opus": new Uint8Array([4, 5]),
      "VID-20260512-WA0003.mp4": new Uint8Array([6, 7]),
      "documento.pdf": new Uint8Array([8]),
    });

    const result = await importWhatsAppZip(file, { storage: createTestStorage() });

    expect(result.archive.imageCount).toBe(1);
    expect(result.archive.audioCount).toBe(1);
    expect(result.archive.videoCount).toBe(1);
    expect(result.archive.documentCount).toBe(1);
    expect(result.messages.flatMap((message) => message.mediaIds)).toHaveLength(3);
    expect(result.report.unlinkedMediaIds).toHaveLength(1);
  });

  it("mantem midia solta arquivada mesmo sem vinculo no texto", async () => {
    const file = await createZipFile({
      "_chat.txt": "12/05/2026, 10:20 - Ana: Mensagem sem anexo explicito",
      "midia-solta.png": new Uint8Array([1]),
    });

    const result = await importWhatsAppZip(file, { storage: createTestStorage() });

    expect(result.mediaItems).toHaveLength(1);
    expect(result.messages[0].mediaIds).toHaveLength(0);
    expect(result.report.unlinkedMediaIds).toEqual([result.mediaItems[0].id]);
  });

  it("rejeita ZIP invalido", async () => {
    const invalidFile = new File(["nao e zip"], "quebrado.zip", { type: "application/zip" });

    await expect(importWhatsAppZip(invalidFile, { storage: createTestStorage() })).rejects.toThrow(
      "Nao foi possivel abrir o .zip",
    );
  });

  it("rejeita ZIP sem arquivo txt de conversa", async () => {
    const file = await createZipFile({
      "imagem.jpg": new Uint8Array([1, 2, 3]),
    });

    await expect(importWhatsAppZip(file, { storage: createTestStorage() })).rejects.toThrow(
      "Nao encontramos o arquivo .txt",
    );
  });
});
