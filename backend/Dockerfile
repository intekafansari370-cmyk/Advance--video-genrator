FROM node:18-alpine

WORKDIR /app

RUN apk add --no-cache ffmpeg chromium python3 make g++ cairo-dev jpeg-dev pango-dev giflib-dev

COPY package*.json ./

RUN npm ci

COPY . .

RUN mkdir -p logs uploads temp

EXPOSE 5000

CMD ["npm", "start"]