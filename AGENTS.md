# kirsk

Projeto sandbox pessoal, para experimentação livre.

## Stack

- Next.js (App Router) e React
- JavaScript
- npm como gerenciador de pacotes

As versões e os scripts disponíveis estão em `package.json`.

## Comandos

- `npm install`: instala as dependências
- `npm run dev`: inicia o servidor de desenvolvimento
- `npm run build`: gera o build de produção
- `npm run start`: serve o build de produção (requer `npm run build` antes)
- `npm run lint`: verifica o código com o ESLint
- `npm run format`: formata os arquivos com o Prettier
- `npm run format:check`: verifica a formatação sem alterar os arquivos

## Estrutura

- `app/`: rotas, layouts e estilos, seguindo as convenções do App Router

## Git

- Branch principal: `main`
- O hook de pre-commit (Husky + lint-staged) roda ESLint e Prettier nos arquivos do commit
