# Find a Friend API

API de adoção de pets feita no desafio da Rocketseat. ORGs cadastram pets e quem quer adotar busca por cidade e entra em contato pelo WhatsApp da ORG.

## Tecnologias

- Node.js + TypeScript
- Fastify 5 + Zod 4
- Drizzle ORM + PostgreSQL
- Vitest (testes unitários, de integração e e2e)
- JWT + refresh token

## Como rodar

Pré-requisitos: Node.js, pnpm e Docker.

```bash
pnpm local:setup      # instala dependências, cria o .env e sobe o Postgres
pnpm db:migrate       # aplica as migrations
pnpm dev              # sobe a API em http://localhost:3000
```

A documentação interativa (Scalar) fica em `http://localhost:3000/docs`.

## Testes

```bash
pnpm test:unit
pnpm test:integration   # precisa do Postgres (pnpm infra:up)
pnpm test:e2e           # precisa do Postgres (pnpm infra:up)
```

## Regras da aplicação

- Deve ser possível cadastrar um pet
- Deve ser possível listar todos os pets disponíveis para adoção em uma cidade
- Deve ser possível filtrar pets por suas características (idade e porte)
- Deve ser possível visualizar detalhes de um pet para adoção
- Deve ser possível se cadastrar como uma ORG
- Deve ser possível realizar login como uma ORG

## Regras de negócio

- Para listar os pets, é obrigatório informar a cidade e o estado
- Uma ORG precisa ter um endereço e um número de WhatsApp
- Um pet deve estar ligado a uma ORG
- O usuário que quer adotar entra em contato com a ORG pelo WhatsApp
- Todos os filtros, além de cidade e estado, são opcionais
- Para uma ORG acessar a aplicação como admin, ela precisa estar logada

## Rotas

| Método | Rota                | Acesso    | Descrição                                      |
| ------ | ------------------- | --------- | ---------------------------------------------- |
| POST   | `/orgs`             | Público   | Cadastra uma ORG                               |
| POST   | `/sessions`         | Público   | Login da ORG (devolve `token` e `refresh_token`) |
| PATCH  | `/sessions/refresh` | Público   | Renova a sessão com o `refresh_token`          |
| POST   | `/sessions/logout`  | Público   | Revoga o `refresh_token`                       |
| POST   | `/pets`             | Logado    | Cadastra um pet para a ORG autenticada         |
| GET    | `/pets`             | Público   | Lista pets por `state` e `city` (obrigatórios), com `age` e `size` opcionais |
| GET    | `/pets/:id`         | Público   | Detalhes do pet, com o WhatsApp da ORG (`org_whatsapp`) |

Valores aceitos: `age` = `PUPPY`, `ADULT`, `SENIOR`; `size` = `SMALL`, `MEDIUM`, `LARGE`.

## Estrutura

Cada feature fica em `src/features/{feature}/`, dividida em camadas:

- `domain/`: entidades, erros, interfaces dos repositórios e casos de uso
- `infra/`: implementações dos repositórios com Drizzle
- `interfaces/`: DTOs (Zod) e controllers HTTP
- `factories/`: monta os casos de uso com seus repositórios
