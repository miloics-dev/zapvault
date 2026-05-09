import type { ArchiveMessage, ArchiveMessageType, MediaItem, MediaType } from "../types/archive";

export interface ParsedChatLine {
  date: string;
  datetime: string;
  rawLine: string;
  sender: string;
  text: string;
  time: string;
  type: ArchiveMessageType;
}

interface MessageLineMatch {
  date: string;
  sender?: string;
  text: string;
  time: string;
}

const CONTROL_CHARS = /[\u200e\u200f\u202a-\u202e]/g;
const SYSTEM_SENDER = "Sistema";

const MESSAGE_PATTERNS: RegExp[] = [
  /^\[(\d{1,2}[./-]\d{1,2}[./-]\d{2,4}),?\s+(\d{1,2}:\d{2}(?::\d{2})?(?:\s?[AP]M)?)\]\s-?\s*(?:(.+?):\s*)?(.*)$/i,
  /^(\d{1,2}[./-]\d{1,2}[./-]\d{2,4}),?\s+(\d{1,2}:\d{2}(?::\d{2})?(?:\s?[AP]M)?)\s-\s(?:(.+?):\s*)?(.*)$/i,
  /^(\d{1,2}[./-]\d{1,2}[./-]\d{2,4})\s+(\d{1,2}:\d{2}(?::\d{2})?(?:\s?[AP]M)?)\s-\s(?:(.+?):\s*)?(.*)$/i,
];

const SYSTEM_MARKERS = [
  "as mensagens e as chamadas sao protegidas",
  "as mensagens e chamadas sao protegidas",
  "messages and calls are end-to-end encrypted",
  "security code changed",
  "codigo de seguranca mudou",
  "alterou o nome do grupo",
  "changed the subject",
  "changed this group's icon",
  "alterou a imagem deste grupo",
  "adicionou",
  "added",
  "removeu",
  "removed",
  "saiu",
  "left",
  "entrou",
  "joined",
  "criou o grupo",
  "created group",
  "mensagens temporarias",
  "disappearing messages",
];

const normalizeLine = (line: string) => line.replace(CONTROL_CHARS, "").trimEnd();

const normalizeForSearch = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

const normalizeDate = (value: string) => {
  const [rawDay = "", rawMonth = "", rawYear = ""] = value.split(/[./-]/);
  const year = rawYear.length === 2 ? `20${rawYear}` : rawYear.padStart(4, "0");

  return `${rawDay.padStart(2, "0")}/${rawMonth.padStart(2, "0")}/${year}`;
};

const normalizeTime = (value: string) => {
  const cleanTime = value.trim().toUpperCase();
  const amPmMatch = cleanTime.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?\s?([AP]M)$/);

  if (amPmMatch) {
    const [, rawHour, minute, second = "00", meridiem] = amPmMatch;
    let hour = Number(rawHour);

    if (meridiem === "PM" && hour < 12) {
      hour += 12;
    }

    if (meridiem === "AM" && hour === 12) {
      hour = 0;
    }

    return `${String(hour).padStart(2, "0")}:${minute}${second ? `:${second}` : ""}`;
  }

  const [hour = "00", minute = "00", second] = cleanTime.split(":");
  return `${hour.padStart(2, "0")}:${minute}${second ? `:${second}` : ""}`;
};

const buildDatetime = (date: string, time: string) => {
  const [day, month, year] = date.split("/");
  return `${year}-${month}-${day}T${time.length === 5 ? `${time}:00` : time}`;
};

const matchMessageLine = (line: string): MessageLineMatch | null => {
  const cleanLine = normalizeLine(line);

  for (const pattern of MESSAGE_PATTERNS) {
    const match = cleanLine.match(pattern);

    if (match) {
      return {
        date: normalizeDate(match[1]),
        time: normalizeTime(match[2]),
        sender: match[3]?.trim(),
        text: match[4] ?? "",
      };
    }
  }

  return null;
};

const isSystemMessage = (sender: string | undefined, text: string) => {
  if (!sender) {
    return true;
  }

  const normalizedText = normalizeForSearch(text);
  return SYSTEM_MARKERS.some((marker) => normalizedText.includes(marker));
};

export const parseWhatsAppChat = (text: string): ParsedChatLine[] => {
  const messages: ParsedChatLine[] = [];
  const lines = text.replace(/\r\n/g, "\n").replace(/\r/g, "\n").split("\n");
  let currentMessage: ParsedChatLine | null = null;

  for (const line of lines) {
    const parsedLine = matchMessageLine(line);

    if (parsedLine) {
      if (currentMessage) {
        messages.push(currentMessage);
      }

      const type = isSystemMessage(parsedLine.sender, parsedLine.text) ? "system" : "text";

      currentMessage = {
        date: parsedLine.date,
        datetime: buildDatetime(parsedLine.date, parsedLine.time),
        rawLine: normalizeLine(line),
        sender: parsedLine.sender?.trim() || SYSTEM_SENDER,
        text: parsedLine.text,
        time: parsedLine.time,
        type,
      };
      continue;
    }

    if (currentMessage && line.trim().length > 0) {
      currentMessage.text = `${currentMessage.text}\n${normalizeLine(line)}`;
      currentMessage.rawLine = `${currentMessage.rawLine}\n${normalizeLine(line)}`;
    }
  }

  if (currentMessage) {
    messages.push(currentMessage);
  }

  return messages;
};

const mediaTypeToMessageType = (mediaType: MediaType): ArchiveMessageType => {
  if (mediaType === "other") {
    return "document";
  }

  return mediaType;
};

export const linkMediaToMessages = (
  parsedMessages: ParsedChatLine[],
  mediaItems: MediaItem[],
  conversationId: string,
): ArchiveMessage[] => {
  const mediaSearchItems = mediaItems.map((mediaItem) => ({
    id: mediaItem.id,
    normalizedFileName: normalizeForSearch(mediaItem.originalFileName),
    type: mediaItem.type,
  }));

  return parsedMessages.map((message, index) => {
    const haystack = normalizeForSearch(`${message.text}\n${message.rawLine}`);
    const linkedMedia = mediaSearchItems.filter((mediaItem) => haystack.includes(mediaItem.normalizedFileName));
    const firstMediaType = linkedMedia[0]?.type;

    return {
      id: `${conversationId}-message-${String(index + 1).padStart(5, "0")}`,
      conversationId,
      datetime: message.datetime,
      date: message.date,
      time: message.time,
      sender: message.sender,
      text: message.text,
      rawLine: message.rawLine,
      mediaIds: linkedMedia.map((mediaItem) => mediaItem.id),
      type: firstMediaType ? mediaTypeToMessageType(firstMediaType) : message.type,
    };
  });
};
