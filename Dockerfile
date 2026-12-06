FROM node:26-alpine AS builder
WORKDIR /simple-form-generator
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:26-alpine
LABEL service="form-generator"
WORKDIR /simple-form-generator
# Docker sets HOSTNAME to the container id, and server.js listens on HOSTNAME
ENV HOSTNAME=0.0.0.0
COPY --from=builder /simple-form-generator/.next/standalone ./
# only the image cache needs to be writable, the code stays owned by root
RUN mkdir .next/cache && chown node:node .next/cache
USER node
EXPOSE 3000
CMD ["node", "server.js"]
