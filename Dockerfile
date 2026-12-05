FROM node:22-slim

RUN apt-get update && apt-get install -y --no-install-recommends git && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY . .

RUN npm install --ignore-scripts --legacy-peer-deps

ENV SKIP_VPS_LOCK=true

EXPOSE 3000

CMD ["node", "index.js"]
