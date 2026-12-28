FROM node:24.12.0-bookworm-slim
WORKDIR /workspace
RUN chown node:node /workspace
USER node
COPY --chown=node:node package.json package-lock.json ./
RUN npm ci --no-audit --no-fund && sha256sum package-lock.json > node_modules/.sandbox-lock
COPY --chown=node:node . .
EXPOSE 5173
CMD ["sh", "scripts/start.sh"]
