import type { Message } from "../../types/domain";

export const normalizeSearchText = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

export const searchMessages = (messages: Message[], query: string) => {
  const normalizedQuery = normalizeSearchText(query);

  if (!normalizedQuery) {
    return messages;
  }

  return messages.filter((message) => {
    const attachmentText = message.attachments?.map((attachment) => attachment.name).join(" ") ?? "";
    const haystack = normalizeSearchText(`${message.sender} ${message.content} ${message.date} ${attachmentText}`);
    return haystack.includes(normalizedQuery);
  });
};
