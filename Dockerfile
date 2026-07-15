# Next.js on Coolify — built with Docker (Build Pack: Dockerfile).
# Nixpacks fails here because it tries to parse the HLS video segments
# (public/media/**/*.ts) as TypeScript; Docker just copies bytes.

FROM node:22-slim
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

# install ALL deps (dev deps like tailwind/typescript are needed to build)
COPY package.json package-lock.json ./
RUN npm ci

# app source (public/media video is served as static files at runtime)
COPY . .
RUN npm run build

ENV NODE_ENV=production
ENV PORT=3000
EXPOSE 3000

# next start -p ${PORT:-3000}  (Coolify injects PORT)
CMD ["npm", "run", "start"]
