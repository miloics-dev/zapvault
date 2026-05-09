import { CheckCircle2, FileText, UploadCloud, XCircle } from "lucide-react";
import type { DragEvent, ChangeEvent } from "react";
import { cn } from "../../lib/utils/cn";

interface ImportDropzoneProps {
  fileName?: string;
  error?: string;
  parsedCount?: number;
  isParsing?: boolean;
  onFileSelected: (file: File) => void;
}

export const ImportDropzone = ({
  fileName,
  error,
  parsedCount,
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
          : "border-br-cyan/35 hover:border-br-cyan hover:bg-br-cyan/5 hover:shadow-cyan",
      )}
      onDragOver={(event) => event.preventDefault()}
      onDrop={handleDrop}
    >
      <input className="sr-only" type="file" accept=".txt,text/plain" onChange={handleInput} />
      <span className="absolute inset-x-8 top-0 h-px bg-cyan-line opacity-70" />
      <span className="grid h-16 w-16 place-items-center rounded-md border border-br-cyan/35 bg-br-cyan/10 text-br-cyan">
        {fileName && !error ? <FileText size={30} /> : <UploadCloud size={30} />}
      </span>
      <strong className="mt-5 font-display text-2xl text-br-white">
        {fileName ? fileName : "Solte o .txt exportado pelo WhatsApp"}
      </strong>
      <p className="mt-3 max-w-xl text-sm leading-6 text-br-silver">
        Exporte a conversa pelo proprio WhatsApp e importe aqui o arquivo .txt. Midias podem ser catalogadas em uma
        etapa futura sem acessar o aplicativo automaticamente.
      </p>
      <span className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-br-cyan/70 bg-br-cyan px-4 font-mono text-sm uppercase text-br-black shadow-cyan transition group-hover:border-br-white group-hover:bg-br-white">
        <UploadCloud size={16} />
        Selecionar arquivo
      </span>

      {isParsing && <p className="mt-4 font-mono text-xs uppercase text-br-cyan">Processando arquivo...</p>}

      {typeof parsedCount === "number" && !error && !isParsing && (
        <p className="mt-4 inline-flex items-center gap-2 rounded-md border border-emerald-300/20 bg-emerald-300/10 px-3 py-2 text-sm text-emerald-200">
          <CheckCircle2 size={16} />
          {parsedCount} mensagens identificadas pelo parser inicial.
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
