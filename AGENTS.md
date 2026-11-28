# AGENTS.md

Diretrizes e convenções gerais para trabalhar neste repositório.

## Stack e arquitetura

- **Framework:** Next.js com **App Router** (`app/`) e React.
- **Linguagem:** JavaScript (não introduzir TypeScript sem solicitação explícita).

## Comandos principais

- `npm install` — instalar dependências
- `npm run dev` — iniciar o servidor de desenvolvimento
- `npm run build` — gerar o build de produção e validar alterações
- `npm run start` — executar o build de produção

## Convenções

- **Simplicidade em primeiro lugar:** manter o mínimo de código, dependências e arquivos de configuração necessários.
- **Next.js moderno (App Router):** preferir Server Components por padrão (evitar `"use client"` sem necessidade) e usar `export const metadata` para metadados.
- **Dependências:** não alterar versões fixadas no `package.json` sem solicitação explícita.
- **Idioma:** manter o conteúdo voltado ao usuário em português (`lang="pt-BR"`).
- **Verificação:** executar `npm run build` após alterações para garantir que o build passa sem erros.

