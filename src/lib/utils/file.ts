export const isTxtFile = (file: File) => {
  const extension = file.name.split(".").pop()?.toLowerCase();
  return extension === "txt" || file.type === "text/plain";
};

export const stripFileExtension = (fileName: string) => fileName.replace(/\.[^/.]+$/, "");
