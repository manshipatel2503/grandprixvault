# Build stage
FROM node:20-alpine AS builder

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

RUN npx prisma generate

# Build application
RUN npm run build

# Production stage
FROM node:20-alpine as backend

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install production dependencies only
RUN npm ci --only=production

# Copy built application from builder stage
COPY --from=builder /app/build ./build
COPY --from=builder /app/node_modules/.prisma ./node_modules/.prisma
COPY --from=builder /app/prisma ./prisma


# Set environment variables
ENV NODE_ENV=production

# Expose port
EXPOSE 3000

# Create startup script
CMD ["sh", "-c", "npm run db:deploy && npm run seed && npm run serve"]

