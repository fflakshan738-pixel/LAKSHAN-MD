FROM node:22-slim

WORKDIR /app

COPY . .

RUN corepack enable
RUN yarn install --frozen-lockfile --ignore-engines || npm install --ignore-engines

EXPOSE 3000

CMD ["node", "index.js"]
