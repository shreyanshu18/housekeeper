# Production image for the Housekeeper sync server.
FROM node:22-alpine

WORKDIR /app
ENV NODE_ENV=production \
    PORT=8080 \
    SYNC_DB=/data/sync.db \
    TRUST_PROXY=1

COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

COPY src ./src

# The database directory must be a mounted volume so data survives redeploys.
RUN mkdir -p /data && chown node:node /data
USER node

EXPOSE 8080
CMD ["node", "--experimental-strip-types", "src/index.ts"]
