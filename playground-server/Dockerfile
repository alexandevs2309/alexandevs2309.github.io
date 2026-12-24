FROM rust:1.100-slim AS build
RUN apt-get update && apt-get install -y git build-essential pkg-config libffi-dev \
    && rm -rf /var/lib/apt/lists/*
RUN git clone --depth 1 https://github.com/alexandevs2309/nexo /nexo
RUN cargo build --release --manifest-path /nexo/prototipo/Cargo.toml

FROM node:20-slim
RUN apt-get update && apt-get install -y libffi8 \
    && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY index.mjs .
COPY --from=build /nexo/prototipo/target/release/basilisco /usr/local/bin/basilisco
ENV NODE_ENV=production \
    PORT=8787 \
    BASILISCO_BIN=basilisco
EXPOSE 8787
CMD ["node", "index.mjs"]
