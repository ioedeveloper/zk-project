FROM aztecprotocol/aztec-nargo:latest

RUN mkdir -p /sha256

COPY noir/sha256/ ./sha256

WORKDIR /sha256

RUN nargo compile