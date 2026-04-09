FROM node:20-alpine AS builder

WORKDIR /app

ENV PORT=3000

COPY package.json package-lock.json tsconfig.json ./
RUN npm ci

COPY src ./src


RUN npm run build

FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

COPY --from=builder /app/dist ./dist

EXPOSE 3000

CMD ["node", "dist/index.js"]
