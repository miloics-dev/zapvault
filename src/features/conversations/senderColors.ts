const hashString = (value: string) => {
  let hash = 0;

  for (let index = 0; index < value.length; index += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(index);
    hash |= 0;
  }

  return Math.abs(hash);
};

export const getSenderNameColor = (sender: string) => {
  const normalizedSender = sender.trim().toLowerCase();
  const hash = hashString(normalizedSender || "sem-remetente");
  const hue = (hash * 137.508) % 360;
  const saturation = 70 + (hash % 12);
  const lightness = 66 + (hash % 8);

  return `hsl(${hue.toFixed(0)} ${saturation}% ${lightness}%)`;
};
