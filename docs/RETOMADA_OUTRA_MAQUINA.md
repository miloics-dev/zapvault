# ZAPVault - Retomada em outra maquina

Este arquivo serve como ponto de retomada do projeto ZAPVault em outra maquina. O pacote de viagem deve levar codigo-fonte, documentacao, assets publicos e a identidade da BlackRaptor Studio sem carregar dependencias geradas.

## Contexto do projeto

ZAPVault e um cofre digital para conversas exportadas oficialmente pelo WhatsApp. O fluxo correto do app e importacao manual de arquivos `.zip` exportados pelo proprio WhatsApp com a opcao "Incluir midia".

Limites importantes:

- Nao fazer scraping do WhatsApp Web.
- Nao acessar banco interno do celular.
- Nao burlar criptografia.
- Nao automatizar coleta nao autorizada.
- Priorizar armazenamento local-first e cuidado com dados pessoais.

## Stack atual

- TypeScript
- React
- Vite
- Tailwind CSS
- JSZip
- Vitest
- Lucide React
- Arquitetura preparada para futuro IndexedDB completo, SQLite/local database e desktop app com Electron ou Tauri.

## Identidade visual do ZAPVault

ZAPVault usa identidade propria dentro do ecossistema BlackRaptor Studio:

- Dark vault, local-first, seguro e tecnologico.
- Green Glow principal: `#62EC4D` (`rgb(98, 236, 77)`).
- Fundo principal: `#05070A`.
- Fundo secundario: `#0B1118`.
- Fundo verde escuro sutil: `#07110C`.

A identidade mae da BlackRaptor Studio continua usando Signature Cyan Glow `#00D4FF`; nao alterar a identidade global da marca ao ajustar apenas o visual do ZAPVault.

## Como rodar

```powershell
npm.cmd install
npm.cmd run dev
```

Acesse:

```text
http://127.0.0.1:5173
```

Nao abra `index.html` por duplo clique; o app precisa ser servido pelo Vite.

## Validacao rapida

```powershell
npm.cmd run test
npm.cmd run build
```

Se o build bater em `Access is denied` do esbuild no sandbox do Windows, rode o mesmo comando fora do sandbox. Esse bloqueio ja ocorreu no ambiente atual e nao indica erro do codigo.

## Estado atual da interface

O MVP atual ja possui:

- Dashboard sem dados mockados de conversa.
- Importacao manual de ZIP oficial do WhatsApp com midia incluida.
- Extracao automatica do `_chat.txt`.
- Parser robusto para formatos comuns de data/hora e mensagens multilinha.
- Classificacao de imagens, videos, audios, documentos e outros arquivos.
- Indice local com `archive.json`, mensagens, midias, caminhos de cofre e relatorio.
- Biblioteca de conversas.
- Visualizador de conversa em calendario mensal.
- Meses e dias fechados por padrao.
- Apenas um dia selecionado por vez.
- Mensagens agrupadas por data.
- Filtro por participante dentro do dia selecionado.
- Preview de imagem, player de video/audio e link para documentos.
- Midias sem vinculo direto preservadas no cofre e marcadas no relatorio.
- Tags visuais e areas futuras de exportacao/IA/privacidade.

## Pontos tecnicos importantes

Arquivos mais relevantes:

- `src/services/whatsappZipImporter.ts`: orquestrador de importacao de ZIP.
- `src/services/whatsappChatParser.ts`: parser e vinculo de midias por nome de arquivo.
- `src/services/mediaClassifier.ts`: classificacao por extensao e MIME type.
- `src/services/storageService.ts`: abstracao do cofre local.
- `src/types/archive.ts`: contratos de archive, mensagens, midias e relatorio.
- `src/components/import/ImportDropzone.tsx`: entrada drag and drop do ZIP.
- `src/components/import/ImportProgress.tsx`: progresso da importacao.
- `src/components/conversations/MediaPreview.tsx`: preview/player/link das midias.
- `src/components/conversations/ConversationTimeline.tsx`: calendario mensal, selecao de dia, filtro de participante, mensagens e midias vinculadas.
- `src/features/import/ImportConversationView.tsx`: fluxo de importacao.
- `src/features/conversations/ConversationViewer.tsx`: resumo do cofre e visualizacao inicial.
- `src/lib/mock-data/conversations.ts`: cria conversas a partir do archive importado.
- `blackraptor-brand-guide`: referencia de identidade visual global da BlackRaptor Studio.
- `public/brand/`: assets publicos usados pela interface.

## Limitacoes atuais

- O storage ja grava blobs em IndexedDB quando disponivel, mas o app ainda nao recarrega a biblioteca importada apos refresh.
- Ainda nao ha SQLite.
- Exportacao PDF/CSV/HTML ainda esta preparada como recurso futuro.
- Analise Inteligente ainda e placeholder; nenhuma API de IA foi integrada.
- Criptografia local ainda nao foi implementada.

## Proximo passo recomendado

O proximo grande passo deve ser persistencia carregavel:

1. Listar arquivos e archives salvos pelo `StorageService`.
2. Reidratar conversas importadas ao abrir o app.
3. Persistir titulos editados, tags e filtros.
4. Depois evoluir para busca avancada e exportacao.

## Conteudo do pacote de viagem

Incluido:

- `src/`
- `docs/`
- `public/`
- `package.json`
- `package-lock.json`
- configs do Vite, TypeScript, Tailwind e PostCSS
- `README.md`
- `.gitignore`

Nao incluido:

- `node_modules/`
- `dist/`
- caches npm
- logs locais
- arquivos `*.tsbuildinfo`
