import { Download, FileText } from "lucide-react";
import { formatBytes } from "../../lib/utils/file";
import type { MediaItem } from "../../types/archive";

interface MediaPreviewProps {
  compact?: boolean;
  mediaItem: MediaItem;
}

export const MediaPreview = ({ compact = false, mediaItem }: MediaPreviewProps) => {
  const title = `${mediaItem.originalFileName} - ${formatBytes(mediaItem.size)}`;

  if (mediaItem.type === "image" && mediaItem.objectUrl) {
    return (
      <figure className="overflow-hidden rounded-md border border-white/10 bg-br-black/55">
        <img
          alt={mediaItem.originalFileName}
          className={compact ? "max-h-44 w-full object-cover" : "max-h-96 w-full object-contain"}
          src={mediaItem.objectUrl}
        />
        <figcaption className="border-t border-white/10 px-3 py-2 text-xs text-br-silver">{title}</figcaption>
      </figure>
    );
  }

  if (mediaItem.type === "video" && mediaItem.objectUrl) {
    return (
      <div className="rounded-md border border-white/10 bg-br-black/55 p-3">
        <video className="max-h-96 w-full rounded bg-black" controls src={mediaItem.objectUrl} />
        <p className="mt-2 text-xs text-br-silver">{title}</p>
      </div>
    );
  }

  if (mediaItem.type === "audio" && mediaItem.objectUrl) {
    return (
      <div className="rounded-md border border-white/10 bg-br-black/55 p-3">
        <p className="mb-2 text-xs text-br-silver">{title}</p>
        <audio className="w-full" controls src={mediaItem.objectUrl} />
      </div>
    );
  }

  return (
    <a
      className="flex items-center justify-between gap-3 rounded-md border border-white/10 bg-br-black/55 px-3 py-3 text-sm text-br-silver transition hover:border-br-green/45 hover:text-br-white"
      download={mediaItem.originalFileName}
      href={mediaItem.objectUrl}
    >
      <span className="flex min-w-0 items-center gap-2">
        <FileText className="shrink-0 text-br-green" size={17} />
        <span className="min-w-0 truncate">{title}</span>
      </span>
      <Download className="shrink-0 text-br-green" size={16} />
    </a>
  );
};
