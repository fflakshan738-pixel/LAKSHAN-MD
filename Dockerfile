FROM node:20-slim

WORKDIR /app

COPY package*.json ./
COPY yarn.lock ./

RUN corepack enable
RUN yarn install --frozen-lockfile || npm install

COPY . .

EXPOSE 3000

CMD ["node", "index.js"]
