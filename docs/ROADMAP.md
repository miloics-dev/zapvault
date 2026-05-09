# Roadmap ZAPVault

## Fase 1: MVP visual + parser básico

- Estrutura React, TypeScript, Vite e Tailwind CSS.
- Identidade visual BlackRaptor Studio.
- Dashboard, importação, biblioteca, visualizador, tags, IA futura e privacidade.
- Parser inicial para `.txt` exportado pelo WhatsApp.

## Fase 2: SQLite/local database

- Persistência local de conversas, mensagens, participantes, tags e anexos.
- Camada de repositório preparada para desktop.
- Migrações versionadas.

## Fase 3: busca avançada e tags

- Índice local de busca.
- Filtros combinados por participante, data, tag e conteúdo.
- Tags por conversa e por mensagem.

## Fase 4: importação de mídia/anexos

- Catálogo manual de mídias exportadas junto à conversa.
- Associação entre mensagem e arquivo.
- Validação de extensão, tamanho e integridade.

## Fase 5: exportação PDF/CSV/HTML

- Exportação de conversa completa.
- Exportação filtrada por busca ou tags.
- Relatório resumido com metadados.

## Fase 6: IA para resumos e análise

- Resumo de conversa.
- Pendências e compromissos.
- Cobranças, valores e acordos.
- Resumo executivo.
- Extração de nomes, empresas, fornecedores e datas.

## Fase 7: versão desktop local-first

- Empacotamento com Electron ou Tauri.
- Banco local.
- Backup local controlado pelo usuário.

## Fase 8: backup criptografado

- Cofre criptografado.
- Rotina de backup e restauração.
- Política clara de chave, recuperação e responsabilidade do usuário.
