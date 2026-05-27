FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
COPY apps/backend/package.json apps/backend/package.json
COPY apps/frontend/package.json apps/frontend/package.json
COPY packages/shared/package.json packages/shared/package.json
RUN npm install
COPY . .
RUN npm run build

FROM node:22-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/apps/backend/package.json apps/backend/package.json
COPY --from=builder /app/apps/frontend/dist apps/frontend/dist
COPY --from=builder /app/apps/backend/dist apps/backend/dist
COPY --from=builder /app/packages/shared/dist packages/shared/dist
RUN npm install --omit=dev
EXPOSE 4000
CMD ["node", "apps/backend/dist/server.js"]
