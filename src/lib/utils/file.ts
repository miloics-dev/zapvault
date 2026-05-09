export const isTxtFile = (file: File) => {
  const extension = file.name.split(".").pop()?.toLowerCase();
  return extension === "txt" || file.type === "text/plain";
};

export const isZipFile = (file: File) => {
  const extension = file.name.split(".").pop()?.toLowerCase();
  return extension === "zip" || file.type === "application/zip" || file.type === "application/x-zip-compressed";
};

export const stripFileExtension = (fileName: string) => fileName.replace(/\.[^/.]+$/, "");

export const getBaseName = (path: string) => path.split(/[\\/]/).filter(Boolean).pop() ?? path;

export const getFileExtension = (fileName: string) => {
  const baseName = getBaseName(fileName);
  const extension = baseName.includes(".") ? baseName.split(".").pop() : "";

  return extension?.toLowerCase() ?? "";
};

export const formatBytes = (bytes: number) => {
  if (!Number.isFinite(bytes) || bytes <= 0) {
    return "0 B";
  }

  const units = ["B", "KB", "MB", "GB"];
  const exponent = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  const value = bytes / 1024 ** exponent;

  return `${value.toFixed(value >= 10 || exponent === 0 ? 0 : 1)} ${units[exponent]}`;
};
