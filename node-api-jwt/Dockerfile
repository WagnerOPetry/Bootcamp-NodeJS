# ETAPA 1: Builder
FROM node:22-alpine AS builder
 
WORKDIR /app
 
# 1. Copia apenas o necessário para instalar dependências
COPY package.json package-lock.json ./
RUN npm ci
 
# 2. Copia a configuração do TS
COPY tsconfig.json ./
 
# 3. COPIA APENAS A PASTA SRC (MANTÉM A ESTRUTURA)
# Remova as linhas que copiam app.ts e server.ts individualmente para ./
COPY src ./src
 
# 4. Agora o build vai funcionar porque a estrutura de pastas está correta
RUN npm run build
 
# ETAPA 2: Runtime (Para a imagem ficar leve)
FROM node:22-alpine
 
WORKDIR /app
 
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
 
# Copia apenas o código compilado da etapa anterior
COPY --from=builder /app/dist ./dist
 
EXPOSE 3000
 
# Para:
CMD ["node", "dist/server.js"]