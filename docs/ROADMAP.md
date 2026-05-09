# Roadmap ZAPVault

## Fase 1: MVP visual + importador de ZIP

- Estrutura React, TypeScript, Vite e Tailwind CSS.
- Identidade visual propria do ZAPVault: dark vault com Green Glow `#62EC4D`, dentro do ecossistema BlackRaptor Studio.
- Dashboard, importacao, biblioteca, visualizador, tags, IA futura e privacidade.
- Parser robusto para `.txt` exportado pelo WhatsApp.
- Importacao de `.zip` com midia incluida usando JSZip.
- Classificacao de imagens, videos, audios, documentos e outros arquivos.
- Indice local com `archive.json`, mensagens, midias e relatorio.

## Fase 2: persistencia local duravel

- Carregar conversas e midias ja importadas apos reiniciar a aplicacao.
- Evoluir `StorageService` para IndexedDB completo ou SQLite em desktop.
- Camada de repositorio preparada para Electron/Tauri.
- Migracoes versionadas.

## Fase 3: busca avancada e tags

- Indice local de busca.
- Filtros combinados por participante, data, tag, conteudo e nome de midia.
- Tags por conversa e por mensagem.

## Fase 4: exportacao PDF/CSV/HTML

- Exportacao de conversa completa.
- Exportacao filtrada por busca ou tags.
- Relatorio resumido com metadados e midias.

## Fase 5: IA para resumos e analise

- Resumo de conversa.
- Pendencias e compromissos.
- Cobrancas, valores e acordos.
- Resumo executivo.
- Extracao de nomes, empresas, fornecedores e datas.

## Fase 6: versao desktop local-first

- Empacotamento com Electron ou Tauri.
- Banco local.
- Backup local controlado pelo usuario.

## Fase 7: backup criptografado

- Cofre criptografado.
- Rotina de backup e restauracao.
- Politica clara de chave, recuperacao e responsabilidade do usuario.
