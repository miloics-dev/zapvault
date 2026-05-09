# ZAPVault

ZAPVault é um cofre digital de conversas criado para arquivar, organizar, pesquisar e analisar conversas exportadas oficialmente do WhatsApp.

O produto nasce como uma aplicação local-first: o usuário importa manualmente arquivos `.txt`, revisa o conteúdo e organiza o acervo por busca, participantes, datas e tags.

## Objetivo

Criar uma base segura e expansível para:

- preservar históricos importantes;
- encontrar mensagens, acordos, valores e pendências;
- organizar conversas por contexto;
- preparar relatórios futuros;
- evoluir para uma versão desktop com armazenamento local.

## Stack

- TypeScript
- React
- Vite
- Tailwind CSS
- Arquitetura preparada para Electron ou Tauri
- SQLite planejado para uma fase futura

## Como rodar

```bash
npm install
npm run dev
```

## Funcionalidades do MVP

- Dashboard com estatísticas.
- Biblioteca de conversas importadas.
- Importação manual de `.txt`.
- Parser básico para exportações brasileiras do WhatsApp.
- Timeline de mensagens.
- Busca dentro da conversa.
- Sistema visual de tags.
- Área de privacidade.
- Placeholders para exportação e análise inteligente.

## Privacidade

O app não acessa WhatsApp automaticamente. Ele não faz scraping, não lê banco interno do celular e não tenta contornar criptografia. Conversas podem conter dados pessoais e devem ser tratadas com cuidado.

## Roadmap resumido

1. MVP visual com parser básico.
2. Banco local SQLite.
3. Busca avançada e tags.
4. Importação de mídias e anexos.
5. Exportação PDF, CSV e HTML.
6. IA para resumo e análise.
7. Versão desktop local-first.
8. Backup criptografado.
