# syntax=docker/dockerfile:1

# --- Build stage: bun installs dependencies and builds the SvelteKit app (adapter-node) ---
FROM oven/bun:1-debian AS build
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile
COPY . .
# SvelteKit imports server modules while building, and db/index.ts throws without DATABASE_URL.
# The value is only a placeholder for the build, the runtime value is set below.
RUN DATABASE_URL=file:build.db bun run build

# --- Runtime stage ---
# node:22-slim (Debian, glibc) runs the server: sharp and libsql ship prebuilt glibc binaries,
# and Node is the runtime adapter-node targets. Alpine (musl) is avoided on purpose.
# bun is copied in only so the owner can run `bun run db:migrate` in the container terminal.
FROM node:22-slim
COPY --from=oven/bun:1-debian /usr/local/bin/bun /usr/local/bin/bun
WORKDIR /app

# Full node_modules on purpose: drizzle-kit and @libsql/client (devDependencies) are needed
# for migrations inside the container. Installed in the build stage on the same Debian/glibc
# platform, so the native sharp and libsql binaries match.
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/build ./build
COPY package.json drizzle.config.ts ./
COPY drizzle ./drizzle
# drizzle.config.ts points at the schema; migrate does not need it, but the config stays valid.
COPY src/lib/server/db/schema.ts ./src/lib/server/db/schema.ts

ENV NODE_ENV=production \
    PORT=3000 \
    HOST=0.0.0.0 \
    DATABASE_URL=file:/data/bks.db \
    UPLOADS_DIR=/data/uploads

# SQLite and the photos live on the /data volume (Coolify mounts a persistent volume there, ADR 0002).
RUN mkdir -p /data/uploads && chown -R node:node /data /app
USER node
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:'+process.env.PORT+'/').then(r=>process.exit(r.status<500?0:1)).catch(()=>process.exit(1))"

# Migrations run on start only with MIGRATE_ON_START=1 (they are read from /app/drizzle).
# Without it run them by hand: docs/nasadenie.md
CMD ["node", "build/index.js"]
