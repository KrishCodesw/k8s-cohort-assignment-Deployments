# --- STAGE 1: The Builder ---
# CRITICAL: You must add "AS builder" here so the second stage can find it!
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./
RUN npm install

# Copy source code
COPY . .

# Compile TypeScript
RUN npm run build

# --- STAGE 2: The Runner ---
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install --only=production

# Now this line will work because "builder" is defined at the top
COPY --from=builder /app/dist ./dist

CMD ["node", "dist/index.js"]