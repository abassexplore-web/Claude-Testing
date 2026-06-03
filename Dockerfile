FROM node:22-alpine AS frontend-build
WORKDIR /app/orgdir
COPY orgdir/package*.json ./
RUN npm install --legacy-peer-deps
COPY orgdir/ ./
RUN npm run build

FROM node:22-alpine AS production
WORKDIR /app

COPY server/package*.json ./server/
RUN cd server && npm install --production

COPY server/ ./server/
COPY --from=frontend-build /app/orgdir/build ./orgdir/build

WORKDIR /app/server
ENV NODE_ENV=production
ENV PORT=8080

RUN node seed.js

EXPOSE 8080
CMD ["node", "index.js"]
