# BUILD

FROM node:26-alpine AS build

RUN npm install -g pnpm@12.29.0

WORKDIR /usr/src/app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .

RUN pnpm build

# PROD DEPENDENCIES

FROM node:26-alpine AS deps

RUN npm install -g pnpm@12.29.0

WORKDIR /usr/src/app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --prod --frozen-lockfile

# START

FROM node:26-alpine

WORKDIR /usr/src/app

COPY --from=build /usr/src/app/package.json ./
COPY --from=build /usr/src/app/dist ./dist
COPY --from=deps /usr/src/app/node_modules ./node_modules

USER node

EXPOSE 3000

CMD ["node", "dist/server.js"]
