# Arquitetura

ZAPVault é organizado por módulos para manter o MVP simples e preparar a evolução local-first.

## Fluxo de importação

1. Usuário seleciona um arquivo `.txt`.
2. A camada de importação valida a extensão.
3. O arquivo é lido no navegador com `FileReader`.
4. O parser converte linhas reconhecidas em mensagens estruturadas.
5. A conversa é adicionada ao estado da aplicação.
6. O usuário é levado ao visualizador da conversa.

## Parser

O parser inicial está em `src/features/parser/whatsappParser.ts`.

Ele reconhece formatos brasileiros comuns:

```txt
[08/05/2026, 14:32:10] Nome: Mensagem
08/05/2026 14:32 - Nome: Mensagem
```

Mensagens com múltiplas linhas são anexadas à mensagem anterior. Em versões futuras, o parser deve tratar:

- mensagens de sistema;
- mídia omitida;
- anexos;
- fusos e variações regionais;
- exportações com nomes contendo dois-pontos;
- validação e relatório de linhas ignoradas.

## Estrutura de dados

Os tipos principais ficam em `src/types/domain.ts`:

- `Conversation`
- `Message`
- `Participant`
- `Tag`
- `Attachment`

## Futuro banco SQLite

A fase 2 deve adicionar uma camada de persistência local com tabelas para:

- conversations;
- messages;
- participants;
- tags;
- conversation_tags;
- message_tags;
- attachments;
- import_runs.

## Módulos principais

- `features/import`: upload e leitura manual de arquivos.
- `features/parser`: parser de exportações `.txt`.
- `features/conversations`: dashboard, biblioteca e visualização.
- `features/search`: busca simples e futura indexação.
- `features/tags`: organização por tags.
- `features/export`: contratos de exportação futura.
- `features/ai-analysis`: placeholder para análise inteligente futura.

## Desktop

A estrutura evita dependência de APIs específicas do navegador fora da camada de importação. Isso facilita uma evolução para Electron ou Tauri com SQLite local e permissões explícitas de leitura/escrita.
