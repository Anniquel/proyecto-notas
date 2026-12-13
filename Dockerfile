# Imagen ligera, solo con dependencias de producción y sin root
FROM node:24-alpine

ENV NODE_ENV=production
WORKDIR /app

# Se copian primero los ficheros de dependencias para aprovechar la caché de capas
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

COPY src ./src

# La imagen oficial de node incluye el usuario "node" sin privilegios
USER node

EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s \
  CMD wget -qO- http://localhost:3000/ >/dev/null || exit 1

CMD ["node", "src/server.js"]
