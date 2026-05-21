# syntax=docker/dockerfile:1
# KiND.PRers — production image (linux/amd64)
# Build: docker build --platform linux/amd64 -t kind-prers:latest .

FROM --platform=linux/amd64 node:22-bookworm-slim AS frontend-build
WORKDIR /app/prototype
COPY prototype/package.json prototype/package-lock.json ./
RUN npm ci
COPY prototype/ ./
RUN npm run build

FROM --platform=linux/amd64 node:22-bookworm-slim AS server-build
WORKDIR /app/server
COPY server/package.json server/package-lock.json ./
RUN npm ci
COPY server/ ./
RUN npm run build

FROM --platform=linux/amd64 node:22-bookworm-slim AS runtime
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /app
ENV NODE_ENV=production
ENV PORT=8080
ENV DATABASE_PATH=/data/kind-prers.sqlite
ENV STATIC_DIR=/app/public

COPY --from=server-build /app/server/dist ./server/dist
COPY --from=server-build /app/server/node_modules ./server/node_modules
COPY --from=server-build /app/server/package.json ./server/package.json
COPY --from=frontend-build /app/prototype/dist ./public

RUN mkdir -p /data && chown -R node:node /data /app
USER node
EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:8080/api/health').then(async r=>{const j=await r.json();process.exit(r.ok&&j.service==='kind-prers'?0:1)}).catch(()=>process.exit(1))"

CMD ["node", "server/dist/index.js"]
