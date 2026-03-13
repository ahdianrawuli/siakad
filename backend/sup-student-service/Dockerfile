FROM node:20-alpine
RUN apk add --no-cache openssl openssl-dev

WORKDIR /app

COPY package*.json ./
COPY yarn.lock ./

RUN yarn install

COPY . .

RUN yarn add prisma@5 @prisma/client@5 && npx prisma generate

EXPOSE 4001

CMD ["yarn", "dev"]
