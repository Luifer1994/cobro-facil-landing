# syntax=docker/dockerfile:1
# La página pública (Astro, estática) servida por nginx.

FROM node:24-alpine AS build
WORKDIR /site
ARG PUBLIC_APP_URL=https://app.cobrofacil.co
ARG PUBLIC_WHATSAPP=573117952897
ENV PUBLIC_APP_URL=$PUBLIC_APP_URL PUBLIC_WHATSAPP=$PUBLIC_WHATSAPP
COPY package*.json ./
RUN npm ci
COPY . .
# Cambia en cada publicación: sin esto Docker reutiliza el build anterior y no entran los festivos ni los precios nuevos.
ARG BUILD_ID=local
RUN echo "build $BUILD_ID" && npm run build

FROM nginx:1.27-alpine AS production
COPY --from=build /site/dist /usr/share/nginx/html
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
