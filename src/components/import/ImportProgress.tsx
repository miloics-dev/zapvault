import { CheckCircle2, Loader2 } from "lucide-react";
import type { ImportProgressState } from "../../types/archive";

interface ImportProgressProps {
  progress?: ImportProgressState;
}

const getPercent = (progress: ImportProgressState) => {
  if (progress.stage === "complete") {
    return 100;
  }

  if (!progress.totalFiles || typeof progress.processedFiles !== "number") {
    return progress.stage === "reading_zip" ? 18 : progress.stage === "processing_messages" ? 72 : 86;
  }

  return Math.min(96, Math.round((progress.processedFiles / Math.max(progress.totalFiles, 1)) * 68) + 18);
};

export const ImportProgress = ({ progress }: ImportProgressProps) => {
  if (!progress || progress.stage === "idle") {
    return null;
  }

  const percent = getPercent(progress);
  const isComplete = progress.stage === "complete";

  return (
    <div className="rounded-lg border border-br-green/20 bg-br-black/45 p-4">
      <div className="flex items-center justify-between gap-4">
        <p className="inline-flex items-center gap-2 font-mono text-xs uppercase text-br-green">
          {isComplete ? <CheckCircle2 size={15} /> : <Loader2 className="animate-spin" size={15} />}
          {progress.label}
        </p>
        {typeof progress.processedFiles === "number" && typeof progress.totalFiles === "number" && (
          <span className="text-xs text-br-silver">
            {progress.processedFiles}/{progress.totalFiles}
          </span>
        )}
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/[0.08]">
        <div
          className="h-full rounded-full bg-br-green shadow-green transition-all duration-300"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
};
