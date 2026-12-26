FROM node:22-alpine

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY server.js game.js content.js duel.js flick.js slice.js snow.js tug.js util.js words5.txt \
    joes.js who-knows-the-joes.js present.js whispers.js whispers-prompts.js rescue.js \
    bible-games.js bible-family.js bible-fun.js bible-kids.js bible-clues.js score-store.js \
    dashboard-access.js dashboard-history.js dashboard-stats.js screen-pairing.js room-recovery.js ./
COPY picture-*.js view-stream.js ./
COPY public ./public

ENV NODE_ENV=production
ENV PORT=4477
EXPOSE 4477

CMD ["node", "server.js"]
