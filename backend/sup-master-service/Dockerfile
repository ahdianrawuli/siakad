FROM node:20-alpine
RUN apk add --no-cache openssl openssl-dev

WORKDIR /app

COPY package*.json ./
COPY package-lock.json ./

RUN npm install

COPY . .

RUN yarn add prisma@5 @prisma/client@5 && npx prisma generate

EXPOSE 4004

CMD ["npm", "run", "dev"]
