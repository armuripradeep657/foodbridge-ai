FROM node:20-alpine AS builder

WORKDIR /usr/src/app

COPY package*.json tsconfig.json next.config.js tailwind.config.js postcss.config.js ./
RUN npm ci

COPY app ./app
COPY components ./components
COPY config ./config
COPY store ./store
COPY services ./services
COPY hooks ./hooks

ARG NEXT_PUBLIC_API_URL=http://localhost:5003/api
ARG NEXT_PUBLIC_SOCKET_URL=http://localhost:5003
ARG NEXT_PUBLIC_GOOGLE_CLIENT_ID=

ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_SOCKET_URL=$NEXT_PUBLIC_SOCKET_URL
ENV NEXT_PUBLIC_GOOGLE_CLIENT_ID=$NEXT_PUBLIC_GOOGLE_CLIENT_ID
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

# Runtime Stage
FROM node:20-alpine

WORKDIR /usr/src/app

COPY --from=builder /usr/src/app/package*.json ./
COPY --from=builder /usr/src/app/.next ./.next
COPY --from=builder /usr/src/app/node_modules ./node_modules
COPY --from=builder /usr/src/app/next.config.js ./

EXPOSE 3003

ENV NODE_ENV=production
ENV PORT=3003

CMD ["npm", "run", "start"]
