# syntax=docker/dockerfile:1
# Build from the repository root: docker build -f apps/api/Dockerfile -t prosthesis-api .

FROM node:24-alpine AS base
RUN npm install -g pnpm@12.3.4
WORKDIR /repo

FROM base AS build
# Dev dependencies of the API include mongodb-memory-server; its binary is only needed for tests.
ENV MONGOMS_DISABLE_POSTINSTALL=1
COPY pnpm-lock.yaml pnpm-workspace.yaml package.json ./
COPY packages/shared/package.json packages/shared/
COPY apps/api/package.json apps/api/
COPY apps/web/package.json apps/web/
RUN pnpm install --frozen-lockfile --filter "@prosthesis/api..."
COPY tsconfig.base.json ./
COPY packages/shared packages/shared
COPY apps/api apps/api
RUN pnpm --filter @prosthesis/shared build \
  && pnpm --filter @prosthesis/api build \
  && pnpm --filter @prosthesis/api deploy --prod /out

FROM node:24-alpine AS runtime
ENV NODE_ENV=production PORT=3000
WORKDIR /app
COPY --from=build --chown=node:node /out/package.json ./
COPY --from=build --chown=node:node /out/node_modules ./node_modules
COPY --from=build --chown=node:node /out/dist ./dist
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD wget -qO- "http://127.0.0.1:${PORT}/api/health" > /dev/null || exit 1
CMD ["node", "dist/main.js"]
