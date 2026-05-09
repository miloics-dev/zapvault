# Privacidade e abordagem ética

ZAPVault foi desenhado para um fluxo seguro, explícito e autorizado.

## Sem scraping

O app não deve fazer scraping do WhatsApp Web, não deve automatizar coleta de mensagens e não deve simular ações do usuário em plataformas de terceiros.

## Sem acesso não autorizado

O app não acessa banco interno de celular, não tenta burlar criptografia e não usa rotas não documentadas para obter conversas.

## Importação manual

O fluxo correto é:

1. O usuário exporta uma conversa pelo próprio WhatsApp.
2. O usuário seleciona o arquivo `.txt` no ZAPVault.
3. O app processa localmente o texto exportado.

## Local-first

A direção do produto é priorizar armazenamento local. Em fases futuras, o SQLite deve guardar conversas, mensagens, tags e anexos no dispositivo do usuário.

## Dados de terceiros

Conversas podem conter dados pessoais de outras pessoas. Em uso profissional, é necessário avaliar consentimento, base legal, retenção, exclusão e controle de acesso.

## LGPD

Caso o projeto evolua para uso comercial ou profissional, a arquitetura deve considerar LGPD desde cedo:

- finalidade clara;
- minimização de dados;
- controle de acesso;
- logs e auditoria;
- exclusão de dados;
- backup criptografado;
- política de privacidade completa.
