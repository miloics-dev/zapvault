import { parseWhatsAppChat } from "../../services/whatsappChatParser";

export interface ParsedWhatsAppMessage {
  date: string;
  time: string;
  sender: string;
  content: string;
  raw: string;
}

export const parseWhatsAppExport = (text: string): ParsedWhatsAppMessage[] => {
  return parseWhatsAppChat(text).map((message) => ({
    date: message.date,
    time: message.time,
    sender: message.sender,
    content: message.text,
    raw: message.rawLine,
  }));
};
