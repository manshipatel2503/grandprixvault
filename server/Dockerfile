FROM node:22-alpine

# Set working directory
WORKDIR /app

# Copy only the package files to install dependencies
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the server files
COPY . .

# Optional: Generate Prisma client (uncomment if you're using Prisma)
# RUN npx prisma generate

# Expose the port the server listens on
EXPOSE 4000

# Default command
CMD ["npm","run",  "start"]
