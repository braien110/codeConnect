# CodeConnect

- `apps/web` contém o app React com Vite, gerado com `npx create-vite` usando o template `react` (JavaScript).
- `apps/api` contém o app Laravel, gerado com `composer create-project laravel/laravel`.

## Primeira configuração

Use Node.js 22.12 ou superior, pnpm 12, Composer 2 e PHP 8.4.1 ou superior com a extensão `pdo_sqlite` habilitada.

Na raiz do workspace, rode `pnpm composer run setup`. O comando instala as dependências dos dois apps, configura o `.env` do Laravel, cria o banco SQLite local, executa as migrations e compila os assets do Laravel.

Para habilitar a autenticação JWT na primeira configuração, rode `pnpm api jwt:secret`. A chave fica em `apps/api/.env` e não deve ser versionada. Os endpoints são `POST /api/register` (`name`, `email`, `password`), `POST /api/login` (`email`, `password`) e `GET /api/user` com o cabeçalho `Authorization: Bearer <access_token>`.

O frontend usa `/api` como base. Em desenvolvimento e no preview do Vite, esse caminho é encaminhado para `http://127.0.0.1:8000`. Em produção, configure o servidor que hospeda o frontend para encaminhar `/api` ao Laravel. O cadastro faz login em seguida; a opção “Lembrar-me” controla se o JWT fica no armazenamento local ou apenas na sessão da aba.

## Comandos na raiz

Para iniciar os dois apps, rode `pnpm dev:web` e `pnpm dev:api` em terminais separados. Por padrão, o React fica em `http://localhost:5173` e o Laravel em `http://127.0.0.1:8000`.

| Comando | Ação |
| --- | --- |
| `pnpm web lint` | Executa o script `lint` do React |
| `pnpm web test` | Executa os testes de componentes com Vitest e React Testing Library |
| `pnpm web test:watch` | Executa os testes do React em modo interativo |
| `pnpm web add zod` | Adiciona uma dependência ao React |
| `pnpm api make:controller ProdutoController` | Gera um controller no Laravel |
| `pnpm api migrate:status` | Mostra o estado das migrations |
| `pnpm api test` | Executa os testes do Laravel |
| `pnpm composer install` | Instala as dependências PHP do Laravel |
| `pnpm build:web` | Compila o React |
| `pnpm build:api` | Compila os assets do Laravel |
