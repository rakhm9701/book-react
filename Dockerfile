FROM node:20.17.0-alpine AS build

WORKDIR /usr/src/booksaw-web

COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile --non-interactive

ARG REACT_APP_API_URL
ENV REACT_APP_API_URL=$REACT_APP_API_URL

COPY . .
RUN yarn build

FROM nginx:1.27-alpine AS production

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /usr/src/booksaw-web/build /usr/share/nginx/html

EXPOSE 80
