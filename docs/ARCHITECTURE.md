# Arquitetura

ZAPVault e organizado por modulos para manter o MVP simples e preparar a evolucao local-first.

## Fluxo de importacao

1. Usuario seleciona um arquivo `.zip` exportado pelo WhatsApp com "Incluir midia".
2. A camada de importacao valida a extensao e abre o ZIP com JSZip.
3. O importador detecta automaticamente o arquivo `.txt` da conversa.
4. O parser converte linhas reconhecidas em mensagens estruturadas.
5. Os demais arquivos do ZIP sao classificados como imagens, videos, audios, documentos ou outros.
6. O importador vincula midias a mensagens quando o nome do arquivo aparece no texto.
7. A camada `StorageService` cria caminhos virtuais de cofre, salva `chat.txt`, midias e `archive.json`.
8. A conversa e adicionada ao estado da aplicacao e exibida no visualizador.

## Parser

O parser principal esta em `src/services/whatsappChatParser.ts`. O wrapper legado fica em `src/features/parser/whatsappParser.ts`.

Ele reconhece formatos comuns:

```txt
08/05/2026, 14:32 - Nome: Mensagem
08/05/2026 14:32 - Nome: Mensagem
[08/05/2026, 14:32:10] Nome: Mensagem
08/05/2026, 14:32 - Mensagem de sistema
```

Mensagens com multiplas linhas sao anexadas a mensagem anterior. Mensagens sem remetente e linhas com marcadores conhecidos de sistema entram como `type: "system"`.

## Estrutura de dados

Os tipos de conversa e UI ficam em `src/types/domain.ts`.

Os tipos especificos de cofre ficam em `src/types/archive.ts`:

- `ConversationArchive`
- `ArchiveMessage`
- `MediaItem`
- `ImportReport`
- `WhatsAppArchiveImportResult`

## Servicos principais

- `services/whatsappZipImporter.ts`: orquestra ZIP, chat, midias, relatorio e indice.
- `services/whatsappChatParser.ts`: parser robusto e vinculo de midia por nome de arquivo.
- `services/mediaClassifier.ts`: extensoes, MIME types e pasta de destino.
- `services/storageService.ts`: abstracao de cofre local com IndexedDB quando disponivel e fallback em memoria.

## Estrutura de cofre

O MVP usa caminhos virtuais preparados para filesystem, IndexedDB, backend, Electron ou Tauri:

```txt
/vault/
  /conversations/
    /{conversationId}/
      archive.json
      chat.txt
      /media/
        /images/
        /videos/
        /audio/
        /documents/
        /other/
```

## Futuro banco local

A fase seguinte deve tornar a persistencia carregavel ao reiniciar a aplicacao:

- conversations;
- messages;
- participants;
- tags;
- conversation_tags;
- message_tags;
- media_items;
- import_runs.

## Desktop

A estrutura evita dependencias irreversiveis do navegador fora da camada de storage/importacao. Isso facilita evolucao para Electron ou Tauri com SQLite local e permissoes explicitas de leitura/escrita.
