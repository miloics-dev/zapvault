export const parseBrazilianDate = (date: string) => {
  const [day, month, year] = date.split("/").map(Number);

  if (!day || !month || !year) {
    return null;
  }

  return new Date(year, month - 1, day);
};

export const formatConversationRange = (first: string, last: string) => {
  if (first === last) {
    return first;
  }

  return `${first} -> ${last}`;
};

export const compareBrazilianDates = (left: string, right: string) => {
  const leftDate = parseBrazilianDate(left);
  const rightDate = parseBrazilianDate(right);

  if (!leftDate || !rightDate) {
    return 0;
  }

  return leftDate.getTime() - rightDate.getTime();
};
