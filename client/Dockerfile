# --- Build client ---
    FROM node:alpine
    WORKDIR /app/client
    COPY package*.json ./
    RUN npm i
    COPY . .
    RUN npm run build

    EXPOSE 4200

    CMD ["npm", "start"]