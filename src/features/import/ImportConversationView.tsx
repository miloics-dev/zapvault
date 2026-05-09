import { AlertTriangle, FileArchive, HardDrive, Image, Music, Paperclip, ShieldCheck, Video } from "lucide-react";
import { useState } from "react";
import { SectionHeader } from "../../components/layout/SectionHeader";
import { ImportDropzone } from "../../components/import/ImportDropzone";
import { ImportProgress } from "../../components/import/ImportProgress";
import { Panel } from "../../components/ui/Panel";
import { formatBytes, isZipFile } from "../../lib/utils/file";
import { importWhatsAppZip } from "../../services/whatsappZipImporter";
import type { ImportProgressState, WhatsAppArchiveImportResult } from "../../types/archive";

interface ImportConversationViewProps {
  onImportComplete: (result: WhatsAppArchiveImportResult) => void;
}

export const ImportConversationView = ({ onImportComplete }: ImportConversationViewProps) => {
  const [fileName, setFileName] = useState<string>();
  const [error, setError] = useState<string>();
  const [progress, setProgress] = useState<ImportProgressState>();
  const [importResult, setImportResult] = useState<WhatsAppArchiveImportResult>();
  const [isImporting, setIsImporting] = useState(false);

  const handleFileSelected = async (file: File) => {
    setFileName(file.name);
    setError(undefined);
    setImportResult(undefined);
    setProgress({ label: "Aguardando leitura do ZIP...", stage: "idle" });

    if (!isZipFile(file)) {
      setError("Envie um arquivo .zip exportado oficialmente pelo WhatsApp com a opcao Incluir midia.");
      return;
    }

    setIsImporting(true);

    try {
      const result = await importWhatsAppZip(file, {
        onProgress: setProgress,
      });

      setImportResult(result);
      setIsImporting(false);
      onImportComplete(result);
    } catch (importError) {
      setError(importError instanceof Error ? importError.message : "Erro inesperado ao importar o ZIP.");
      setProgress({ label: "Importacao interrompida.", stage: "error" });
      setIsImporting(false);
    }
  };

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Importacao manual"
        title="Importar ZIP do WhatsApp"
        description="Carregue o .zip oficial com midia incluida. O ZapVault extrai mensagens e arquivos localmente, sem enviar conversas para servicos externos."
      />

      <ImportDropzone
        completedLabel={
          importResult
            ? `${importResult.archive.messageCount} mensagens e ${importResult.archive.mediaCount} midias indexadas.`
            : undefined
        }
        error={error}
        fileName={fileName}
        isParsing={isImporting}
        onFileSelected={handleFileSelected}
      />

      <ImportProgress progress={progress} />

      {importResult && (
        <Panel className="p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <p className="font-mono text-xs uppercase text-br-green">Resumo da importacao</p>
              <h2 className="mt-2 font-display text-2xl text-br-white">{importResult.archive.title}</h2>
              <p className="mt-2 text-sm leading-6 text-br-silver">
                {importResult.archive.originalZipName} - {formatBytes(importResult.archive.totalSize)} - cofre{" "}
                {importResult.archive.vaultPath}
              </p>
            </div>
            <span className="grid h-12 w-12 place-items-center rounded-md border border-br-green/30 bg-br-green/10 text-br-green">
              <FileArchive size={24} />
            </span>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
            {[
              { icon: <HardDrive size={17} />, label: "Mensagens", value: importResult.archive.messageCount },
              { icon: <Image size={17} />, label: "Imagens", value: importResult.archive.imageCount },
              { icon: <Video size={17} />, label: "Videos", value: importResult.archive.videoCount },
              { icon: <Music size={17} />, label: "Audios", value: importResult.archive.audioCount },
              {
                icon: <Paperclip size={17} />,
                label: "Docs/outros",
                value: importResult.archive.documentCount + importResult.archive.otherCount,
              },
            ].map((item) => (
              <div key={item.label} className="rounded-md border border-white/10 bg-br-black/45 p-3">
                <p className="inline-flex items-center gap-2 font-mono text-xs uppercase text-br-silver">
                  {item.icon}
                  {item.label}
                </p>
                <strong className="mt-2 block font-display text-2xl text-br-white">{item.value}</strong>
              </div>
            ))}
          </div>
        </Panel>
      )}

      <Panel className="p-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-start">
          <span className="grid h-11 w-11 place-items-center rounded-md border border-br-green/30 bg-br-green/10 text-br-green">
            <ShieldCheck size={22} />
          </span>
          <div>
            <h2 className="font-display text-xl text-br-white">Privacidade e limite tecnico do MVP</h2>
            <p className="mt-2 text-sm leading-6 text-br-silver">
              O processamento acontece no navegador. Este fluxo nao acessa WhatsApp Web, nao coleta dados
              automaticamente, nao tenta ler banco interno do celular e nao burla criptografia.
            </p>
            <p className="mt-3 inline-flex items-start gap-2 rounded-md border border-yellow-300/20 bg-yellow-300/10 px-3 py-2 text-sm leading-6 text-yellow-100">
              <AlertTriangle className="mt-1 shrink-0" size={16} />
              Conversas e midias podem conter dados pessoais de terceiros. Importe somente materiais que voce tem
              permissao para arquivar.
            </p>
          </div>
        </div>
      </Panel>
    </div>
  );
};
