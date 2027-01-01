# B7Estoque — Backend

API RESTful para gerenciamento e controle de estoque — incluindo cadastro de usuários, categorias, produtos e registro de movimentações (entradas e saídas) — desenvolvida com **Node.js**, **TypeScript**, **Express 5**, **Drizzle ORM** e **PostgreSQL**.

---

## Tecnologias Utilizadas

- **Runtime & Linguagem:** Node.js, TypeScript (`tsx` em desenvolvimento)
- **Framework HTTP:** Express 5, CORS
- **Banco de Dados & ORM:** PostgreSQL (`postgres`), Drizzle ORM & Drizzle Kit
- **Validação & Segurança:** Zod, Bcrypt
- **Upload & Processamento de Imagens:** Multer, Sharp
- **Qualidade & Padronização:** Husky, Commitlint (Conventional Commits), lint-staged, Prettier

---

## Estrutura do Projeto

```text
src/
├── controllers/   # Recebimento das requisições HTTP e retorno das respostas
├── db/
│   ├── connection.ts
│   └── schema/    # Tabelas e tipos do Drizzle (users, categories, products, movements)
├── middleware/    # Tratamento global de erros (AppError, ZodError, erros internos)
├── routes/        # Definição e agrupamento das rotas da API (/api)
├── services/      # Regras de negócio e consultas ao banco de dados
├── utils/         # Funções auxiliares (hash de senha, formatação de entidades, AppError)
├── validators/    # Schemas de validação com Zod
└── server.ts      # Ponto de entrada da aplicação Express
```

---

## Modelagem de Dados

O schema em `src/db/schema/` contempla quatro entidades principais:

- **`users`** — Usuários do sistema (com suporte a avatar, perfil administrador, token e _soft delete_ via `deleted_at`).
- **`categories`** — Categorias de produtos (com _soft delete_).
- **`products`** — Produtos vinculados a uma categoria, preço unitário, unidade de medida (`kg`, `g`, `mg`, `l`, `ml`, `un`), estoque atual, estoque mínimo e estoque máximo.
- **`movements`** — Histórico de movimentações de estoque (`in` para entrada e `out` para saída), registrando produto, usuário responsável, quantidade e preço unitário.

---

## Como Executar Localmente

### Pré-requisitos

- **Node.js** (v20 ou superior)
- **PostgreSQL** em execução

### Passo a passo

1. **Instale as dependências:**

   ```bash
   npm install
   ```

2. **Configure as variáveis de ambiente:**

   Crie um arquivo `.env` na raiz do projeto com base no `.env.example`:

   ```bash
   cp .env.example .env
   ```

   Ajuste os valores conforme o seu ambiente local:

   ```env
   PORT=3001
   NODE_ENV=development
   DATABASE_URL=postgresql://usuario:senha@localhost:5432/b7estoque
   BASE_URL=http://localhost:3001
   ```

3. **Aplique o schema no banco de dados:**

   ```bash
   npm run db:push
   # ou, para rodar migrations geradas:
   npm run db:migrate
   ```

4. **Inicie o servidor em modo de desenvolvimento:**

   ```bash
   npm run dev
   ```

   A API ficará disponível em `http://localhost:3001/api`.

---

## Scripts Disponíveis

| Script                | Descrição                                                          |
| --------------------- | ------------------------------------------------------------------ |
| `npm run dev`         | Inicia o servidor em modo _watch_ com `tsx` e variáveis do `.env`  |
| `npm run build`       | Compila o projeto TypeScript para a pasta `dist/`                  |
| `npm start`           | Executa a versão compilada (`dist/server.js`)                      |
| `npm run typecheck`   | Verifica a tipagem do projeto sem emitir arquivos (`tsc --noEmit`) |
| `npm run db:generate` | Compila o projeto e gera novas migrations com o Drizzle Kit        |
| `npm run db:migrate`  | Executa as migrations pendentes no PostgreSQL                      |
| `npm run db:push`     | Sincroniza o schema diretamente com o banco de dados               |
| `npm run db:studio`   | Abre o Drizzle Studio para visualizar e gerenciar os dados         |

---

## Endpoints Implementados

Base URL: `/api`

- `GET /api/ping` — Health check da API (`{ "pong": true }`)
- `POST /api/users` — Criação de novo usuário (`name`, `email`, `password`)

---

## Padrão de Commits e Git Hooks

O projeto utiliza **Husky** para garantir qualidade e padronização antes de cada commit:

- **`pre-commit`**: formata automaticamente os arquivos em _stage_ com **Prettier** (`lint-staged`) e executa a checagem de tipos (`npm run typecheck`).
- **`commit-msg`**: valida a mensagem de commit seguindo o padrão **Conventional Commits** (`@commitlint/config-conventional`).

Exemplos de mensagens válidas:

```text
feat: add authentication endpoint
fix: handle soft-deleted user on registration
refactor: extract token helpers to utils
docs: update API endpoints in README
```
