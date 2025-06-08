FROM node:14

ARG NPM_TOKEN

RUN apt -y update
RUN npm install typescript -g && npm install typescript@latest -g && npm i -g nodemon
RUN mkdir /app/

WORKDIR /app/

COPY .npmrc.docker /app/.npmrc
COPY ["package.json", "/app/"]
COPY ["tsconfig.json", "/app/"]
RUN npm install
RUN rm -f /app/.npmrc

COPY src /app/src
RUN tsc

EXPOSE 5004

CMD ["node", "./dist/server.js"]