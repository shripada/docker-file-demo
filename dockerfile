FROM node:20-alpine

WORKDIR /app

ENV PORT=3000

COPY package.json package-lock.json tsconfig.json ./
COPY src ./src

RUN npm ci # This line can be placed before COPY src ./src. The reason is in case any change happens in this layer, but no changes to package.json, we end up unnecessarily installing deps.
RUN npm run build

ENV NODE_ENV=production

EXPOSE 3000

CMD ["node", "dist/index.js"]
