# Stage 1: Build the application
FROM node:20-slim AS builder

WORKDIR /app

# Copy package files and install dependencies
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts

# Copy source code and build
COPY index.html vite.config.js ./
COPY src/ ./src/
RUN node node_modules/vite/bin/vite.js build

# Stage 2: Lightweight production image
FROM node:20-alpine

WORKDIR /app

# Install serve globally for static file serving
RUN npm install -g serve@14

# Copy only the built output
COPY --from=builder /app/dist ./dist

EXPOSE 3000

CMD ["serve", "-s", "dist", "-l", "3000"]
