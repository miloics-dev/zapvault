# ZAPVault

Aplicacao local-first da BlackRaptor Studio para arquivar conversas exportadas oficialmente do WhatsApp.

O MVP usa React, TypeScript, Vite, Tailwind CSS e JSZip. Ele permite importar um arquivo `.zip` exportado pelo WhatsApp com a opcao "Incluir midia", processar o `_chat.txt`, classificar imagens, videos, audios e documentos, e visualizar a conversa em uma timeline pesquisavel com previews de midia.

## Identidade visual

ZAPVault usa uma identidade dark vault propria dentro do ecossistema BlackRaptor Studio. A cor principal do produto e Green Glow `#62EC4D`, aplicada em bordas, botoes, foco, glows e destaques da interface.

## Como rodar

```bash
npm install
npm run dev
```

Depois, abra o endereco local exibido pelo Vite.

No Windows, para abrir direto no navegador externo, use:

```bat
abrir-zapvault.cmd
```

Nao abra o `index.html` por duplo clique. Ele e a entrada de desenvolvimento do Vite e precisa ser servido por `npm run dev` ou `npm run dev:open`.

## Como testar com um ZIP real

1. No WhatsApp, exporte uma conversa ou grupo usando "Incluir midia".
2. No ZAPVault, abra `Importar`.
3. Solte o `.zip` na area de importacao ou selecione pelo botao.
4. Ao concluir, abra a conversa no visualizador e confira mensagens, imagens, videos, audios, documentos e midias sem vinculo direto.

## Documentacao

- [docs/README.md](docs/README.md)
- [docs/ROADMAP.md](docs/ROADMAP.md)
- [docs/PRIVACY.md](docs/PRIVACY.md)
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)

## Aviso

ZAPVault nao faz scraping, nao acessa WhatsApp Web, nao acessa banco interno de celular e nao tenta burlar criptografia. O fluxo correto e importacao manual de arquivos exportados pelo proprio usuario.

## Licenca

Todos os direitos reservados. O codigo esta disponivel publicamente apenas para consulta; nenhuma permissao de uso, copia, modificacao ou distribuicao e concedida. Veja [LICENSE](LICENSE).
