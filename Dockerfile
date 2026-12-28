FROM oven/bun:1.4.5-slim AS compile
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile --ignore-scripts
COPY next.config.mjs tsconfig.json ./
COPY app ./app
RUN bun run build

FROM oven/bun:1.4.5-slim
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1 NODE_ENV=production
COPY package.json bun.lock next.config.mjs ./
RUN bun install --production --frozen-lockfile --ignore-scripts && bun pm cache rm
COPY --from=compile --chown=bun:bun /app/.next ./.next
# Use the Bun runtime directly, without the image's Node fallback shim.
ENV PATH="/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin"
USER bun
EXPOSE 8080
CMD ["bun", "run", "start"]
