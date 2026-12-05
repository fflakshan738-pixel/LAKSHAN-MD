FROM node:20
WORKDIR /app
COPY package*.json ./
RUN git config --global url."https://github.com/".insteadOf "ssh://git@github.com/" && git config --global url."https://github.com/".insteadOf "git@github.com:" && npm install --legacy-peer-deps
COPY . .
CMD ["npm", "start"]
