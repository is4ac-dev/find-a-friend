# Find a Friend API

API de adoção de pets. Fastify 5 + Zod 4 (`fastify-type-provider-zod`) + Drizzle ORM + PostgreSQL, testes com Vitest, gerenciador `pnpm`.

## Comandos

- `pnpm dev`: sobe o servidor com `tsx watch` (lê `.env`).
- `pnpm build`: gera `dist/server.js` (bundle ESM via `tsup`, config em `tsup.config.ts`). Bundler porque o `node` puro não resolve os aliases `#root/*` nem imports `.ts`.
- `pnpm start`: roda `dist/server.js` com `node` (lê `.env` se existir; em produção usa as variáveis do ambiente). Exige `pnpm build` antes.
- `pnpm typecheck`: `tsc --noEmit`.
- `pnpm test:unit` / `test:integration` / `test:e2e`, ou `pnpm vitest run` para tudo.
- `pnpm infra:up`: sobe o Postgres (docker compose, porta 5432). Os testes de integração e e2e precisam dele.
- `pnpm db:generate` / `db:migrate`: migrations do Drizzle.
- `pnpm jobs:cleanup-refresh-tokens`: apaga refresh tokens expirados (lê `.env`).

O banco de testes precisa terminar em `_test` (o `global-setup` recusa outro nome) e é limpo antes de cada teste.

## Arquitetura

Cada feature fica em `src/features/{feature}/` dividida em camadas:

```
domain/          regras de negócio, sem dependência externa
  entities/        tipos do domínio (ex.: Org), sem importar do Drizzle
  errors/          erros de domínio
  repositories/    só as INTERFACES dos repositórios
  use-cases/       casos de uso
infra/           implementações técnicas
  repositories/    implementações Drizzle das interfaces do domínio
interfaces/      camada mais externa, expõe o serviço (independente de protocolo)
  dtos/            schemas Zod de request/response (`*-request.dto.ts`, `*-response.dto.ts`)
  http/
    controllers/   controllers Fastify
    middlewares/   hooks Fastify reutilizáveis (ex.: `verifyJwt` em `features/auth`)
    {feature}.routes.ts   agrega os controllers da feature
factories/       composition root: monta caso de uso + repositório (`make-*-use-case.ts`)
```

- Regra de dependência: `domain` não importa nada de `infra` nem de `interfaces`. `infra` e `interfaces` conhecem o `domain`. Só `factories/` conhece todas as camadas. Controllers chamam a factory, nunca instanciam repositório.
- `src/routes.ts` registra as rotas de cada feature com o prefixo (`/orgs`, `/sessions`). Os controllers declaram a rota como `''` (ou `'/:id'`), sem repetir o prefixo. `app.ts` só registra `routes`.
- `src/modules/shared/` guarda o que é compartilhado entre features (client e schema do banco).
- Aliases (`package.json` `imports`): `#root/*`, `#test/*`, `#modules/*`, `#features/*`. Imports locais usam extensão `.ts`.

## Convenções de código

- Aspas simples. TypeScript estrito (`noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`).
- HTTP usa `snake_case` no corpo (`author_name`); o resto do código usa `camelCase`. O controller faz o mapeamento.
- No controller, não desestruture `request.body`: leia `request.body.campo`.
- Remover a senha do retorno é responsabilidade do **caso de uso**, não do repositório. Repositório não valida regra de negócio.
- Exemplos no Swagger: `.meta({ example: ... })` nos campos dos DTOs. O exemplo de erro reaproveita a mensagem do próprio erro de domínio.
- O `node` puro não executa `parameter properties` (`constructor(private readonly x)`); o dev roda com `tsx`. Em produção o `start` roda o bundle gerado pelo `build`, então isso só vale para o dev.
- IDs são UUID (`randomUUID`), senha com `bcrypt` chamado direto no caso de uso.
- Autenticação: `POST /sessions` devolve um JWT de acesso (`@fastify/jwt`, `sub` = id da org, expira em 10 min, ver `ACCESS_TOKEN_OPTIONS`) e um `refresh_token`. O caso de uso só valida credenciais e o controller assina o token e chama `CreateRefreshTokenUseCase`. `InvalidCredentialsError` serve para email inexistente e senha errada (não revelar quais emails existem). Rotas protegidas usam `{ onRequest: [verifyJwt] }`, leem `request.user.sub` (o id da org vem sempre do token, nunca do body) e declaram `security: [{ bearerAuth: [] }]` no `schema` para o Swagger/Scalar exibir o campo do Bearer token (o esquema `bearerAuth` está registrado em `app.ts`). Exemplo: `POST /pets`. Refresh token: opaco (32 bytes aleatórios), guardado só como hash SHA-256 na tabela `refresh_tokens`, válido por 7 dias e trafega no body (`refresh_token`), para servir web e mobile. `PATCH /sessions/refresh` faz rotação (revoga o usado e emite novo). Reuso de um token já revogado revoga todos os tokens da org (detecção de reuso) e devolve 401 `InvalidRefreshTokenError`. `POST /sessions/logout` (body `refresh_token`) revoga o token e é idempotente: sempre 204, e não conta como reuso. O access token já emitido continua válido até expirar (10 min). Exige `JWT_SECRET` no `.env`; os testes usam o valor do `vitest.config.ts`.

## Testes

Escrever os testes primeiro (TDD) e implementar depois. Um teste por regra de negócio; evitar testes redundantes (se uma asserção já implica a outra, manter só uma).

- Nomes de `it`: `should be able to ...` / `should not be able to ...`.
- Unitários: `test/unit/features/{feature}/` com `in-memory-{feature}-repository.ts` e `utils/` para todos os helpers (`makeSut`, `makeCreateOrgInput`, `expectUuid`...). Cada teste monta seu estado com `makeSut()`; sem `let` compartilhado nem `beforeEach`.
- Integração: `test/integration/features/{feature}/` testa os repositórios Drizzle contra o banco real.
- E2E: `test/e2e/features/{feature}/` usa `app.inject`, com helpers em `utils/`.
- Dados de teste de banco: `test/factories/` (`makeX` monta o objeto, `createX` grava no banco).

## Fluxo de trabalho

- Responder em português; código, nomes de teste e commits em inglês.
- Commits no estilo Conventional Commits (`feat:`, `chore:`...), com o trailer de co-autoria.
- **Não criar branch, commit ou push sem o usuário pedir.** Pedido de commit/push vale para a branch atual (hoje, `main`).
- Antes de decisões de arquitetura ou de escopo, dar uma recomendação e perguntar. Não inventar responsabilidades nem regras que não foram pedidas.
- Não encerrar processos que o usuário iniciou (por exemplo o `pnpm dev` dele).
- Ao terminar uma mudança, rodar `pnpm typecheck` e os testes afetados.

## Pendências conhecidas

- Sem política de tamanho mínimo de senha (hoje `min(1)`).
- A limpeza de refresh tokens expirados é um script (`pnpm jobs:cleanup-refresh-tokens`, em `auth/interfaces/jobs/`) que ainda precisa ser agendado no deploy. Só apaga os expirados; os revogados ainda válidos ficam por causa da detecção de reuso.
- Token válido de uma org que não existe mais: o `POST /pets` devolveria 500 (violação da FK). Não há remoção de org nem `findById` em `OrgsRepository`.
- Email duplicado simultâneo: a checagem do caso de uso não é atômica; a constraint `unique` do banco devolveria 500.
