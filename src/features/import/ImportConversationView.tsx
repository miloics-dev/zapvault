import { ShieldCheck } from "lucide-react";
import { useState } from "react";
import { SectionHeader } from "../../components/layout/SectionHeader";
import { ImportDropzone } from "../../components/import/ImportDropzone";
import { Panel } from "../../components/ui/Panel";
import { parseWhatsAppExport } from "../parser/whatsappParser";
import { isTxtFile, stripFileExtension } from "../../lib/utils/file";
import type { Message } from "../../types/domain";

interface ImportConversationViewProps {
  onImportComplete: (title: string, sourceFile: string, messages: Message[]) => void;
}

export const ImportConversationView = ({ onImportComplete }: ImportConversationViewProps) => {
  const [fileName, setFileName] = useState<string>();
  const [error, setError] = useState<string>();
  const [parsedCount, setParsedCount] = useState<number>();
  const [isParsing, setIsParsing] = useState(false);

  const handleFileSelected = (file: File) => {
    setFileName(file.name);
    setError(undefined);
    setParsedCount(undefined);

    if (!isTxtFile(file)) {
      setError("Envie um arquivo .txt exportado oficialmente pelo WhatsApp.");
      return;
    }

    setIsParsing(true);
    const reader = new FileReader();

    reader.onload = () => {
      const text = String(reader.result ?? "");
      const parsedMessages = parseWhatsAppExport(text);

      if (parsedMessages.length === 0) {
        setError("Nao encontramos mensagens no padrao brasileiro esperado.");
        setIsParsing(false);
        return;
      }

      const messages: Message[] = parsedMessages.map((message, index) => ({
        id: `imported-${Date.now()}-${index}`,
        ...message,
      }));

      setParsedCount(messages.length);
      setIsParsing(false);
      onImportComplete(stripFileExtension(file.name), file.name, messages);
    };

    reader.onerror = () => {
      setError("Nao foi possivel ler o arquivo selecionado.");
      setIsParsing(false);
    };

    reader.readAsText(file, "UTF-8");
  };

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Importacao manual"
        title="Adicionar conversa exportada"
        description="ZAPVault trabalha somente com arquivos fornecidos pelo usuario. Exporte a conversa pelo WhatsApp, selecione o .txt e revise o resultado no visualizador."
      />

      <ImportDropzone
        error={error}
        fileName={fileName}
        isParsing={isParsing}
        onFileSelected={handleFileSelected}
        parsedCount={parsedCount}
      />

      <Panel className="p-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-start">
          <span className="grid h-11 w-11 place-items-center rounded-md border border-br-cyan/30 bg-br-cyan/10 text-br-cyan">
            <ShieldCheck size={22} />
          </span>
          <div>
            <h2 className="font-display text-xl text-br-white">Limite etico e tecnico do MVP</h2>
            <p className="mt-2 text-sm leading-6 text-br-silver">
              Este fluxo nao acessa WhatsApp Web, nao coleta dados automaticamente, nao tenta ler banco interno do
              celular e nao burla criptografia. A origem correta e sempre a exportacao oficial feita pelo usuario.
            </p>
          </div>
        </div>
      </Panel>
    </div>
  );
};
