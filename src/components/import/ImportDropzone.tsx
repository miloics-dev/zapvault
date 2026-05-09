import { CheckCircle2, FileArchive, UploadCloud, XCircle } from "lucide-react";
import type { DragEvent, ChangeEvent } from "react";
import { cn } from "../../lib/utils/cn";

interface ImportDropzoneProps {
  fileName?: string;
  error?: string;
  completedLabel?: string;
  isParsing?: boolean;
  onFileSelected: (file: File) => void;
}

export const ImportDropzone = ({
  fileName,
  error,
  completedLabel,
  isParsing = false,
  onFileSelected,
}: ImportDropzoneProps) => {
  const handleDrop = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    const [file] = Array.from(event.dataTransfer.files);

    if (file) {
      onFileSelected(file);
    }
  };

  const handleInput = (event: ChangeEvent<HTMLInputElement>) => {
    const [file] = Array.from(event.target.files ?? []);

    if (file) {
      onFileSelected(file);
    }
  };

  return (
    <label
      className={cn(
        "group relative flex min-h-[310px] cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed bg-br-black/45 p-8 text-center transition",
        error
          ? "border-red-400/50"
          : "border-br-green/35 hover:border-br-green hover:bg-br-green/5 hover:shadow-green",
      )}
      onDragOver={(event) => event.preventDefault()}
      onDrop={handleDrop}
    >
      <input
        className="sr-only"
        type="file"
        accept=".zip,application/zip,application/x-zip-compressed"
        onChange={handleInput}
      />
      <span className="absolute inset-x-8 top-0 h-px bg-green-line opacity-70" />
      <span className="grid h-16 w-16 place-items-center rounded-md border border-br-green/35 bg-br-green/10 text-br-green">
        {fileName && !error ? <FileArchive size={30} /> : <UploadCloud size={30} />}
      </span>
      <strong className="mt-5 font-display text-2xl text-br-white">
        {fileName ? fileName : "Solte o .zip exportado pelo WhatsApp"}
      </strong>
      <p className="mt-3 max-w-xl text-sm leading-6 text-br-silver">
        Use a exportacao oficial do WhatsApp com a opcao Incluir midia. O ZIP sera processado localmente para
        identificar conversa, imagens, videos, audios e documentos.
      </p>
      <span className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-br-green/70 bg-br-green px-4 font-mono text-sm uppercase text-br-black shadow-green transition group-hover:border-br-white group-hover:bg-br-white">
        <UploadCloud size={16} />
        Selecionar arquivo
      </span>

      {isParsing && <p className="mt-4 font-mono text-xs uppercase text-br-green">Processando ZIP...</p>}

      {completedLabel && !error && !isParsing && (
        <p className="mt-4 inline-flex items-center gap-2 rounded-md border border-emerald-300/20 bg-emerald-300/10 px-3 py-2 text-sm text-emerald-200">
          <CheckCircle2 size={16} />
          {completedLabel}
        </p>
      )}

      {error && (
        <p className="mt-4 inline-flex items-center gap-2 rounded-md border border-red-300/20 bg-red-400/10 px-3 py-2 text-sm text-red-200">
          <XCircle size={16} />
          {error}
        </p>
      )}
    </label>
  );
};
