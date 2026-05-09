import { getFileExtension } from "../lib/utils/file";
import type { MediaType } from "../types/archive";

const IMAGE_EXTENSIONS = new Set(["jpg", "jpeg", "png", "webp", "gif", "heic", "heif"]);
const VIDEO_EXTENSIONS = new Set(["mp4", "mov", "3gp", "mkv", "webm"]);
const AUDIO_EXTENSIONS = new Set(["opus", "ogg", "m4a", "mp3", "aac", "amr", "wav"]);
const DOCUMENT_EXTENSIONS = new Set([
  "pdf",
  "doc",
  "docx",
  "xls",
  "xlsx",
  "ppt",
  "pptx",
  "txt",
  "zip",
]);

const MIME_TYPES: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  gif: "image/gif",
  heic: "image/heic",
  heif: "image/heif",
  mp4: "video/mp4",
  mov: "video/quicktime",
  "3gp": "video/3gpp",
  mkv: "video/x-matroska",
  webm: "video/webm",
  opus: "audio/ogg",
  ogg: "audio/ogg",
  m4a: "audio/mp4",
  mp3: "audio/mpeg",
  aac: "audio/aac",
  amr: "audio/amr",
  wav: "audio/wav",
  pdf: "application/pdf",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  xls: "application/vnd.ms-excel",
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  ppt: "application/vnd.ms-powerpoint",
  pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  txt: "text/plain",
  zip: "application/zip",
};

export interface ClassifiedMedia {
  extension: string;
  folder: "images" | "videos" | "audio" | "documents" | "other";
  mimeType: string;
  type: MediaType;
}

export const classifyMediaFile = (fileName: string): ClassifiedMedia => {
  const extension = getFileExtension(fileName);

  if (IMAGE_EXTENSIONS.has(extension)) {
    return {
      extension,
      folder: "images",
      mimeType: MIME_TYPES[extension] ?? "image/*",
      type: "image",
    };
  }

  if (VIDEO_EXTENSIONS.has(extension)) {
    return {
      extension,
      folder: "videos",
      mimeType: MIME_TYPES[extension] ?? "video/*",
      type: "video",
    };
  }

  if (AUDIO_EXTENSIONS.has(extension)) {
    return {
      extension,
      folder: "audio",
      mimeType: MIME_TYPES[extension] ?? "audio/*",
      type: "audio",
    };
  }

  if (DOCUMENT_EXTENSIONS.has(extension)) {
    return {
      extension,
      folder: "documents",
      mimeType: MIME_TYPES[extension] ?? "application/octet-stream",
      type: "document",
    };
  }

  return {
    extension,
    folder: "other",
    mimeType: "application/octet-stream",
    type: "other",
  };
};
