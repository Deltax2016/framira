# Next.js on Coolify — built with Docker (not Nixpacks).
# Nixpacks tries to parse the HLS video segments (public/media/**/*.ts) as
# TypeScript and crashes; Docker just copies bytes, so this is robust.

# ---- build ---------------------------------------------------------
FROM node:22-slim AS builder
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

# ---- run -----------------------------------------------------------
FROM node:22-slim AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000

# production dependencies only (next, react, resend, gsap, hls.js)
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# build output + static assets (public includes the HLS media)
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/next.config.ts ./next.config.ts

EXPOSE 3000
CMD ["npm", "run", "start"]
