# syntax=docker/dockerfile:1
# Builds the site with the published tfw image and serves it with Caddy
# (typst-for-web: docs/deploy.md).
FROM ghcr.io/efe-clk/tfw:0.3 AS tfw

FROM tfw AS site
ARG TFW_BASE_URL
COPY . /site
RUN tfw build --root /site --out /dist --env production \
    && if [ -f /dist/_redirects.caddy ]; then \
         mv /dist/_redirects.caddy /redirects.caddy; \
       else \
         : > /redirects.caddy; \
       fi

FROM caddy:2.10-alpine
COPY --from=tfw /usr/share/tfw/Caddyfile /etc/caddy/Caddyfile
COPY --from=site /redirects.caddy /etc/caddy/redirects.caddy
COPY --from=site /dist /srv
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s \
    CMD wget -q --spider http://127.0.0.1/ || exit 1
