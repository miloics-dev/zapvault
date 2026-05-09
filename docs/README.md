# ZAPVault

ZAPVault e um cofre digital de conversas criado para arquivar, organizar, pesquisar e analisar conversas exportadas oficialmente do WhatsApp.

O produto nasce como uma aplicacao local-first: o usuario importa manualmente arquivos `.zip` com midia incluida, revisa mensagens e arquivos, e organiza o acervo por busca, participantes, datas e tags.

## Objetivo

Criar uma base segura e expansivel para:

- preservar historicos importantes;
- encontrar mensagens, acordos, valores e pendencias;
- organizar conversas por contexto;
- arquivar imagens, videos, audios e documentos associados;
- preparar relatorios futuros;
- evoluir para uma versao desktop com armazenamento local.

## Stack

- TypeScript
- React
- Vite
- Tailwind CSS
- JSZip
- Arquitetura preparada para Electron ou Tauri
- SQLite/IndexedDB planejados para fases futuras

## Como rodar

```bash
npm install
npm run dev
```

## Funcionalidades do MVP

- Dashboard com estatisticas.
- Biblioteca de conversas importadas.
- Importacao manual de `.zip` exportado pelo WhatsApp com midia incluida.
- Parser robusto para `_chat.txt` e variacoes comuns de data/hora.
- Classificacao de imagens, videos, audios, documentos e outros arquivos.
- Indice local com `archive.json`, mensagens, midias e relatorio de importacao.
- Timeline de mensagens com previews de imagem, player de video/audio e link para documentos.
- Busca dentro da conversa.
- Sistema visual de tags.
- Area de privacidade.
- Placeholders para exportacao e analise inteligente.

## Privacidade

O app nao acessa WhatsApp automaticamente. Ele nao faz scraping, nao le banco interno do celular e nao tenta contornar criptografia. Conversas podem conter dados pessoais e devem ser tratadas com cuidado.

## Roadmap resumido

1. MVP visual com parser e importador de ZIP.
2. Persistencia local duravel em IndexedDB/SQLite.
3. Busca avancada e tags.
4. Exportacao PDF, CSV e HTML.
5. IA para resumo e analise.
6. Versao desktop local-first.
7. Backup criptografado.
