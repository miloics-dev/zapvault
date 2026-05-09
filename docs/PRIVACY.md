# Privacidade e abordagem etica

ZAPVault foi desenhado para um fluxo seguro, explicito e autorizado.

## Sem scraping

O app nao deve fazer scraping do WhatsApp Web, nao deve automatizar coleta de mensagens e nao deve simular acoes do usuario em plataformas de terceiros.

## Sem acesso nao autorizado

O app nao acessa banco interno de celular, nao tenta burlar criptografia e nao usa rotas nao documentadas para obter conversas.

## Importacao manual

O fluxo correto e:

1. O usuario exporta uma conversa pelo proprio WhatsApp usando "Incluir midia".
2. O usuario seleciona o arquivo `.zip` no ZAPVault.
3. O app processa localmente o `_chat.txt` e as midias do ZIP.
4. O app cria um indice local com mensagens, arquivos, tipos e relatorio de importacao.

## Local-first

A direcao do produto e priorizar armazenamento local. O MVP ja isola o storage em `StorageService`; fases futuras devem tornar IndexedDB/SQLite carregaveis ao reiniciar a aplicacao.

## Dados de terceiros

Conversas e midias podem conter dados pessoais de outras pessoas. Em uso profissional, e necessario avaliar consentimento, base legal, retencao, exclusao e controle de acesso.

## LGPD

Caso o projeto evolua para uso comercial ou profissional, a arquitetura deve considerar LGPD desde cedo:

- finalidade clara;
- minimizacao de dados;
- controle de acesso;
- logs e auditoria;
- exclusao de dados;
- backup criptografado;
- politica de privacidade completa.
