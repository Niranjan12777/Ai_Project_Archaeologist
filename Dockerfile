FROM node:22-alpine

WORKDIR /app

COPY . .

RUN npm ci --include=dev

RUN npm run build --workspace=Backend/worker

CMD ["npm", "run", "start", "--workspace=Backend/worker"]
