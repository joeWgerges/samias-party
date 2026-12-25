FROM node:22-alpine

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY server.js game.js content.js duel.js flick.js slice.js snow.js tug.js util.js words5.txt ./
COPY public ./public

ENV NODE_ENV=production
ENV PORT=4477
EXPOSE 4477

CMD ["node", "server.js"]
