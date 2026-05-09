export interface ParsedWhatsAppMessage {
  date: string;
  time: string;
  sender: string;
  content: string;
  raw: string;
}

interface MessageLineMatch {
  date: string;
  time: string;
  sender: string;
  content: string;
}

const CONTROL_CHARS = /[\u200e\u200f\u202a-\u202e]/g;

const MESSAGE_PATTERNS: RegExp[] = [
  /^\[(\d{2}\/\d{2}\/\d{4}),?\s+(\d{2}:\d{2}(?::\d{2})?)\]\s([^:]+):\s?(.*)$/,
  /^(\d{2}\/\d{2}\/\d{4})\s+(\d{2}:\d{2}(?::\d{2})?)\s-\s([^:]+):\s?(.*)$/,
];

const normalizeLine = (line: string) => line.replace(CONTROL_CHARS, "").trimEnd();

const matchMessageLine = (line: string): MessageLineMatch | null => {
  const cleanLine = normalizeLine(line);

  for (const pattern of MESSAGE_PATTERNS) {
    const match = cleanLine.match(pattern);

    if (match) {
      return {
        date: match[1],
        time: match[2],
        sender: match[3].trim(),
        content: match[4] ?? "",
      };
    }
  }

  return null;
};

export const parseWhatsAppExport = (text: string): ParsedWhatsAppMessage[] => {
  const messages: ParsedWhatsAppMessage[] = [];
  const lines = text.replace(/\r\n/g, "\n").replace(/\r/g, "\n").split("\n");
  let currentMessage: ParsedWhatsAppMessage | null = null;

  for (const line of lines) {
    const parsedLine = matchMessageLine(line);

    if (parsedLine) {
      if (currentMessage) {
        messages.push(currentMessage);
      }

      currentMessage = {
        ...parsedLine,
        raw: normalizeLine(line),
      };
      continue;
    }

    if (currentMessage && line.trim().length > 0) {
      // Mensagens exportadas pelo WhatsApp podem quebrar linha; aqui anexamos
      // ao bloco anterior. Futuramente, este ponto pode separar mensagens de
      // sistema, anexos e linhas de midia omitida.
      currentMessage.content = `${currentMessage.content}\n${normalizeLine(line)}`;
      currentMessage.raw = `${currentMessage.raw}\n${normalizeLine(line)}`;
    }
  }

  if (currentMessage) {
    messages.push(currentMessage);
  }

  return messages;
};
