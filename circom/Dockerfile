FROM rustlang/rust:nightly

RUN  DEBIAN_FRONTEND=noninteractive apt-get update && apt-get install \
    -y build-essential cmake git libgmp3-dev libssl-dev wget curl

ENV NODE_VERSION=20.19.4
RUN curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash
ENV NVM_DIR=/root/.nvm
RUN . "$NVM_DIR/nvm.sh" && nvm install ${NODE_VERSION}
RUN . "$NVM_DIR/nvm.sh" && nvm use v${NODE_VERSION}
RUN . "$NVM_DIR/nvm.sh" && nvm alias default v${NODE_VERSION}
ENV PATH="/root/.nvm/versions/node/v${NODE_VERSION}/bin/:${PATH}"
RUN node --version
RUN npm --version
RUN npm install -g npm

RUN git clone https://github.com/iden3/circom.git

RUN git clone https://github.com/iden3/circomlib.git

WORKDIR circom

RUN cargo build --release && cargo install --path circom

RUN npm install -g snarkjs && mkdir sha256

COPY circom/sha256/ ./sha256

WORKDIR sha256

RUN mkdir results
RUN circom sha256.circom --r1cs --c --no_asm -o ./results

# Install deps for running the generated c++ executable to compute witness
RUN apt-get install -y nlohmann-json3-dev nasm libgmp-dev

WORKDIR results/sha256_cpp

RUN cp ../../input.json ./input.json && cp ../sha256.r1cs ./sha256.r1cs

RUN make && ./sha256 ./input.json ./witness.wtns

RUN snarkjs powersoftau new bn128 15 pot15_0000.ptau -v && \
    snarkjs powersoftau contribute pot15_0000.ptau pot15_0001.ptau --name="First contribution" -v -e="random text" && \
    snarkjs powersoftau prepare phase2 pot15_0001.ptau pot15_final.ptau -v -e="nojan" && \
    snarkjs groth16 setup sha256.r1cs pot15_final.ptau sha256_0000.zkey && \
    snarkjs zkey contribute sha256_0000.zkey sha256_0001.zkey --name="1st Contributor Name" -v -e="random text" && \
    snarkjs zkey export verificationkey sha256_0001.zkey verification_key.json

RUN snarkjs groth16 prove sha256_0001.zkey witness.wtns proof.json public.json

RUN snarkjs groth16 verify verification_key.json public.json proof.json

WORKDIR ../../../

RUN mkdir hashChecker

COPY circom/hashChecker/ ./hashChecker

WORKDIR hashChecker

RUN mkdir results

RUN circom calculate_hash.circom --r1cs --c --no_asm -o ./results

WORKDIR results/calculate_hash_cpp

RUN cp ../../input.json ./input.json && cp ../calculate_hash.r1cs ./calculate_hash.r1cs

RUN make && ./calculate_hash ./input.json ./witness.wtns

RUN snarkjs powersoftau new bn128 15 pot15_0000.ptau -v && \
    snarkjs powersoftau contribute pot15_0000.ptau pot15_0001.ptau --name="Random contribution" -v -e="random text" && \
    snarkjs powersoftau prepare phase2 pot15_0001.ptau pot15_final.ptau -v -e="nojan" && \
    snarkjs groth16 setup calculate_hash.r1cs pot15_final.ptau calculate_hash_0000.zkey && \
    snarkjs zkey contribute calculate_hash_0000.zkey calculate_hash_0001.zkey --name="1st Contributor Name" -v -e="random text" && \
    snarkjs zkey export verificationkey calculate_hash_0001.zkey verification_key.json

RUN snarkjs groth16 prove calculate_hash_0001.zkey witness.wtns proof.json public.json