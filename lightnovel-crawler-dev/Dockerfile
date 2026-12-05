FROM python:3.10-slim-bookworm AS runner

RUN apt-get update -yq \
    && apt-get install -yq \
    wget tar xz-utils make cmake g++ libffi-dev libegl1 libopengl0 libxcb-cursor0 \
    libnss3 libgl1-mesa-glx libxcomposite1 libxrandr2 libxi6 fontconfig \
    libxkbcommon-x11-0 libxtst6 libxkbfile1 libxcomposite-dev libxdamage-dev \
    && apt-get clean autoclean \
    && apt-get autoremove -yq \
    && rm -rf /var/lib/apt/lists/*

RUN wget -nv -O- https://download.calibre-ebook.com/linux-installer.sh | sh /dev/stdin \
    && ln -s /opt/calibre/ebook-convert /usr/local/bin/ebook-convert

RUN useradd -ms /bin/bash lncrawl

FROM node:22-alpine AS web-builder

WORKDIR /app/lncrawl-web
COPY lncrawl-web/package.json lncrawl-web/package-lock.json ./
RUN npm ci
COPY lncrawl-web/ ./
RUN npm run build

FROM runner

WORKDIR /app

COPY --chown=lncrawl:lncrawl requirements-server.txt .
RUN python -m pip install --no-cache-dir -r requirements-server.txt

COPY --chown=lncrawl:lncrawl sources sources
COPY --chown=lncrawl:lncrawl lncrawl lncrawl
COPY --from=web-builder --chown=lncrawl:lncrawl /app/lncrawl/bots/server/web lncrawl/bots/server/web

ENV OUTPUT_PATH=/data/output \
    DATABASE_URL=sqlite:////data/lncrawl.db \
    LNCRAWL_MODE=dev \
    PYTHONUNBUFFERED=1
RUN mkdir -p /data/output && chown -R lncrawl:lncrawl /data

USER lncrawl
ENTRYPOINT ["python", "-m", "lncrawl"]
CMD ["--bot", "server", "--suppress"]
