# syntax=docker/dockerfile:1.7
# ─────────────────────────────────────────────────────────────────────────────
# Multi-stage, optimized Dockerfile for fiqih-class8-api
# - Stage 1 (deps):    install ALL deps (incl. dev) for building TypeScript
# - Stage 2 (build):   compile TS -> dist
# - Stage 3 (prune):   install ONLY production deps (small node_modules)
# - Stage 4 (runner):  minimal runtime image (node:alpine, non-root, tini)
# ─────────────────────────────────────────────────────────────────────────────

ARG NODE_VERSION=20.18.0
ARG ALPINE_VERSION=3.20

# ─── Stage 1: install all dependencies ───────────────────────────────────────
FROM node:${NODE_VERSION}-alpine${ALPINE_VERSION} AS deps
WORKDIR /app

# Install build toolchain only here (needed by bcrypt native build).
RUN apk add --no-cache --virtual .build-deps python3 make g++ libc6-compat

COPY package.json package-lock.json* ./

# Reproducible install. Use BuildKit cache for npm to speed up rebuilds.
RUN --mount=type=cache,id=npm-deps,target=/root/.npm,sharing=locked \
    npm ci --no-audit --no-fund

# ─── Stage 2: build TypeScript ───────────────────────────────────────────────
FROM node:${NODE_VERSION}-alpine${ALPINE_VERSION} AS build
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY tsconfig.json package.json ./
COPY src ./src

RUN npm run build

# ─── Stage 3: prune to production deps only ──────────────────────────────────
FROM node:${NODE_VERSION}-alpine${ALPINE_VERSION} AS prune
WORKDIR /app

RUN apk add --no-cache --virtual .build-deps python3 make g++ libc6-compat

COPY package.json package-lock.json* ./
RUN --mount=type=cache,id=npm-prune,target=/root/.npm,sharing=locked \
    npm ci --omit=dev --no-audit --no-fund \
 && npm cache clean --force \
 && apk del .build-deps

# ─── Stage 4: minimal runtime image ──────────────────────────────────────────
FROM node:${NODE_VERSION}-alpine${ALPINE_VERSION} AS runner

# tini for proper PID 1 signal handling; wget for HEALTHCHECK.
RUN apk add --no-cache tini wget \
 && addgroup -S app && adduser -S app -G app

WORKDIR /app
ENV NODE_ENV=production \
    PORT=5000 \
    NPM_CONFIG_LOGLEVEL=warn

COPY --from=prune  /app/node_modules ./node_modules
COPY --from=build  /app/dist         ./dist
COPY package.json ./

USER app
EXPOSE 5000

HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD wget -qO- "http://127.0.0.1:${PORT}/api/all/course" >/dev/null 2>&1 || exit 1

ENTRYPOINT ["/sbin/tini", "--"]
CMD ["node", "dist/server.js"]
