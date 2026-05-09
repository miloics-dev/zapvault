# ZAPVault

Aplicação local-first da BlackRaptor Studio para arquivar conversas exportadas oficialmente do WhatsApp.

O MVP inicial usa React, TypeScript, Vite e Tailwind CSS. Ele permite importar um arquivo `.txt`, processar mensagens brasileiras comuns do WhatsApp e visualizar a conversa em uma timeline pesquisável.

## Como rodar

```bash
npm install
npm run dev
```

Depois, abra o endereço local exibido pelo Vite.

## Documentação

- [docs/README.md](docs/README.md)
- [docs/ROADMAP.md](docs/ROADMAP.md)
- [docs/PRIVACY.md](docs/PRIVACY.md)
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)

## Aviso

ZAPVault não faz scraping, não acessa WhatsApp Web, não acessa banco interno de celular e não tenta burlar criptografia. O fluxo correto é importação manual de arquivos exportados pelo próprio usuário.
