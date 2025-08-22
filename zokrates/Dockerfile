FROM zokrates/zokrates

RUN mkdir sha256

COPY zokrates/sha256/sha256.zok sha256/sha256.zok

WORKDIR sha256

RUN zokrates compile -i sha256.zok
RUN start_sec=$(date +%s) && \
    start_nsec=$(date +%N) && \
    zokrates setup --proving-scheme gm17 && \
    end_sec=$(date +%s) && \
    end_nsec=$(date +%N) && \
    duration_sec=$((end_sec - start_sec)) && \
    duration_nsec=$((end_nsec - start_nsec)) && \
    # Handle cases where nanoseconds wrap around
    if [ "$duration_nsec" -lt 0 ]; then \
        duration_sec=$((duration_sec - 1)); \
        duration_nsec=$((1000000000 + duration_nsec)); \
    fi && \
    duration_ms=$((duration_nsec / 1000000)) && \
    echo "Setup time: ${duration_sec}.${duration_ms} seconds"
RUN zokrates compute-witness -a 1 2 3 4 --verbose
RUN start_sec=$(date +%s) && \
    start_nsec=$(date +%N) && \
    zokrates generate-proof --proving-scheme gm17 && \
    end_sec=$(date +%s) && \
    end_nsec=$(date +%N) && \
    duration_sec=$((end_sec - start_sec)) && \
    duration_nsec=$((end_nsec - start_nsec)) && \
    # Handle cases where nanoseconds wrap around
    if [ "$duration_nsec" -lt 0 ]; then \
        duration_sec=$((duration_sec - 1)); \
        duration_nsec=$((1000000000 + duration_nsec)); \
    fi && \
    duration_ms=$((duration_nsec / 1000000)) && \
    echo "Proof time: ${duration_sec}.${duration_ms} seconds"
RUN start_sec=$(date +%s) && \
    start_nsec=$(date +%N) && \
    zokrates verify && \
    end_sec=$(date +%s) && \
    end_nsec=$(date +%N) && \
    duration_sec=$((end_sec - start_sec)) && \
    duration_nsec=$((end_nsec - start_nsec)) && \
    # Handle cases where nanoseconds wrap around
    if [ "$duration_nsec" -lt 0 ]; then \
        duration_sec=$((duration_sec - 1)); \
        duration_nsec=$((1000000000 + duration_nsec)); \
    fi && \
    duration_ms=$((duration_nsec / 1000000)) && \
    echo "Verify time: ${duration_sec}.${duration_ms} seconds"

    WORKDIR ../

    RUN mkdir hashChecker

    COPY zokrates/hashChecker/calculate_hash.zok hashChecker/calculate_hash.zok

    WORKDIR hashChecker

    RUN zokrates compile -i calculate_hash.zok
    RUN start_sec=$(date +%s) && \
    start_nsec=$(date +%N) && \
    zokrates setup --proving-scheme gm17 && \
    end_sec=$(date +%s) && \
    end_nsec=$(date +%N) && \
    duration_sec=$((end_sec - start_sec)) && \
    duration_nsec=$((end_nsec - start_nsec)) && \
    # Handle cases where nanoseconds wrap around
    if [ "$duration_nsec" -lt 0 ]; then \
        duration_sec=$((duration_sec - 1)); \
        duration_nsec=$((1000000000 + duration_nsec)); \
    fi && \
    duration_ms=$((duration_nsec / 1000000)) && \
    echo "Setup time: ${duration_sec}.${duration_ms} seconds"
RUN zokrates compute-witness -a 1234 2 3 4 16382790289988537028417564277589554649233048801038362947503054340165041751802 --verbose
RUN start_sec=$(date +%s) && \
    start_nsec=$(date +%N) && \
    zokrates generate-proof --proving-scheme gm17 && \
    end_sec=$(date +%s) && \
    end_nsec=$(date +%N) && \
    duration_sec=$((end_sec - start_sec)) && \
    duration_nsec=$((end_nsec - start_nsec)) && \
    # Handle cases where nanoseconds wrap around
    if [ "$duration_nsec" -lt 0 ]; then \
        duration_sec=$((duration_sec - 1)); \
        duration_nsec=$((1000000000 + duration_nsec)); \
    fi && \
    duration_ms=$((duration_nsec / 1000000)) && \
    echo "Proof time: ${duration_sec}.${duration_ms} seconds"
RUN start_sec=$(date +%s) && \
    start_nsec=$(date +%N) && \
    zokrates verify && \
    end_sec=$(date +%s) && \
    end_nsec=$(date +%N) && \
    duration_sec=$((end_sec - start_sec)) && \
    duration_nsec=$((end_nsec - start_nsec)) && \
    # Handle cases where nanoseconds wrap around
    if [ "$duration_nsec" -lt 0 ]; then \
        duration_sec=$((duration_sec - 1)); \
        duration_nsec=$((1000000000 + duration_nsec)); \
    fi && \
    duration_ms=$((duration_nsec / 1000000)) && \
    echo "Verify time: ${duration_sec}.${duration_ms} seconds"
