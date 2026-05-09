# ZAPVault - Retomada em outra maquina

Este arquivo serve como ponto de retomada do projeto ZAPVault em outra maquina. O pacote de viagem foi preparado para levar o codigo-fonte, documentacao, assets publicos e a identidade da BlackRaptor Studio sem carregar dependencias geradas.

## Contexto do projeto

ZAPVault e um cofre digital para conversas exportadas oficialmente pelo WhatsApp. O fluxo correto do app e importacao manual de arquivos `.txt` exportados pelo proprio WhatsApp.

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
- Lucide React
- Arquitetura preparada para futuro SQLite/local database e desktop app com Electron ou Tauri.

Ambiente usado no ultimo pacote:

- Node.js `v24.14.1`
- npm `11.11.0`

Node 20 ou superior deve funcionar bem.

## Como rodar

1. Abra um terminal dentro da pasta.
2. Instale as dependencias:

```powershell
npm install
```

Se o PowerShell bloquear o comando `npm`, use:

```powershell
npm.cmd install
```

4. Rode o servidor local:

```powershell
npm run dev
```

Ou, no PowerShell:

```powershell
npm.cmd run dev
```

5. Acesse:

```text
http://127.0.0.1:5173
```

## Validacao rapida

Para confirmar que o projeto compila:

```powershell
npm.cmd run build
```

Para testar o build de producao:

```powershell
npm.cmd run preview
```

## Estado atual da interface

O MVP atual ja possui:

- Dashboard sem dados mockados de conversa.
- Importacao manual de arquivo `.txt`.
- Parser basico para exports brasileiros do WhatsApp.
- Biblioteca de conversas.
- Visualizador de conversa em calendario mensal.
- Meses e dias fechados por padrao.
- Apenas um dia selecionado por vez.
- Mensagens agrupadas por data.
- Filtro por participante dentro do dia selecionado.
- Menu de participantes custom dark/transparente, sem dropdown branco nativo.
- Cor estavel por remetente, aplicada somente ao nome do usuario.
- Quebra segura de mensagens longas para evitar scroll horizontal.
- Tags visuais e areas futuras de exportacao/IA/privacidade.

## Pontos tecnicos importantes

Arquivos mais relevantes:

- `src/components/conversations/ConversationTimeline.tsx`: calendario mensal, selecao de dia, filtro de participante, renderizacao das mensagens.
- `src/features/conversations/senderColors.ts`: cor estavel por remetente.
- `src/features/parser/whatsappParser.ts`: parser inicial de `.txt` do WhatsApp.
- `src/features/import/ImportConversationView.tsx`: fluxo de importacao do arquivo.
- `src/lib/mock-data/conversations.ts`: mocks removidos; conversa entra via importacao.
- `src/styles/globals.css`: identidade visual, fundos e utilitario `break-anywhere`.
- `blackraptor-brand-guide`: referencia de identidade visual da BlackRaptor Studio.
- `public/brand/`: assets publicos usados pela interface.

## Comportamentos recentes implementados

- O app nao abre automaticamente o primeiro dia ao entrar na conversa.
- Clicar em um mes abre apenas os cards de dias.
- Clicar em um dia abre as mensagens daquele dia.
- Clicar em outro dia fecha o dia anterior automaticamente.
- O filtro de participante mostra somente as mensagens daquele usuario no dia aberto.
- Mensagens longas quebram dentro do card e nao devem gerar barra horizontal.

## Limitacoes atuais

- As conversas importadas ainda ficam em memoria; ao recarregar a pagina, os dados importados podem ser perdidos.
- Ainda nao ha SQLite, IndexedDB ou persistencia local definitiva.
- Exportacao PDF/CSV/HTML ainda esta preparada como recurso futuro.
- Analise Inteligente ainda e placeholder; nenhuma API de IA foi integrada.
- Midias/anexos ainda nao sao importados.

## Proximo passo recomendado

O proximo grande passo deve ser persistencia local:

1. Decidir entre `localStorage` temporario, IndexedDB ou SQLite futuro.
2. Salvar conversas importadas e titulos editados.
3. Persistir tags e filtro/metadata de participantes.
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

## Observacao para retomar o projeto

Ao abrir em outra maquina, comece por:

```text
Ler docs/RETOMADA_OUTRA_MAQUINA.md, consultar o guia de marca da BlackRaptor Studio e continuar a partir do MVP atual.
```
