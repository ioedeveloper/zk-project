# ZKP Language Primitive Tests

This directory contains JavaScript scripts that replicate the functionality of the Docker-based primitive tests for three Zero-Knowledge Proof (ZKP) languages: **Circom**, **Noir**, and **ZoKrates**.

## Overview

These scripts perform the same steps as the original Dockerfile, including:
- Environment setup and dependency installation
- Circuit compilation and constraint generation
- Witness generation
- Proof generation and verification
- Groth16 proving system setup (where applicable)

## Prerequisites

Before running these scripts, ensure you have the following installed:

### System Requirements
- **Node.js** v20.19.4 or later
- **Git** for cloning repositories
- **npm** for package management

### Language-Specific Requirements

#### Circom
- **Circom** (already installed and available in PATH)
- **C++ compiler** (for witness generation)
- **snarkjs** (will be installed automatically)

#### Noir
- **Rust** and **Cargo** (for installing nargo)
- **nargo** CLI tool (will be installed automatically if not present)

#### ZoKrates
- **ZoKrates** binary (see installation instructions below)
- **Docker** (alternative installation method)

## Installation

### 1. Clone the Repository
```bash
git clone <repository-url>
cd zk-project/primitive_tests
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Ensure Circom is Available
```bash
# Verify Circom is in your PATH
which circom
circom --version

# If not available, install Circom:
# Visit: https://docs.circom.io/getting-started/installation/
```

### 4. Install ZoKrates (if not already installed)
```bash
# Option 1: Using the provided path (macOS)
export PATH="/Users/ioedeveloper/.zokrates/bin:$PATH"

# Option 2: Using Docker
docker run -v $PWD:/home/zokrates/code -w /home/zokrates/code zokrates/zokrates

# Option 3: Manual installation
# Visit: https://zokrates.github.io/gettingstarted/installation.html
```

## Usage

### Running All Tests
To run primitive tests for all three languages:

```bash
node run_all_primitive_tests.js
```

### Running Individual Language Tests

#### Circom Tests
```bash
cd circom
node setup_and_test.js
```

#### Noir Tests
```bash
cd noir
node setup_and_test.js
```

#### ZoKrates Tests
```bash
cd zokrates
node setup_and_test.js
```

## What Each Script Does

### Circom (`setup_and_test.js`)
1. **Environment Setup**
   - Verifies Circom is already installed and available
   - Clones Circomlib repository for standard library functions
   - Installs snarkjs globally

2. **SHA256 Test**
   - Compiles SHA256 circuit with R1CS and C++ output
   - Generates C++ executable for witness computation
   - Sets up Groth16 proving system
   - Generates and verifies proofs

3. **Hash Checker Test**
   - Compiles hash verification circuit
   - Performs same proving system setup
   - Generates and verifies proofs

### Noir (`setup_and_test.js`)
1. **Environment Setup**
   - Installs nargo CLI tool
   - Clones Noir repository

2. **SHA256 Test**
   - Creates Noir package structure
   - Implements simplified SHA256 circuit
   - Compiles to ACIR artifacts
   - Generates witness through execution

3. **Hash Checker Test**
   - Creates hash verification circuit
   - Compiles and analyzes constraints
   - Generates witness files

**Note**: Noir uses different proving systems than Circom. For Groth16 proofs, external tools like Barretenberg are needed.

### ZoKrates (`setup_and_test.js`)
1. **Environment Setup**
   - Checks for ZoKrates installation
   - Clones ZoKrates repository

2. **SHA256 Test**
   - Creates SHA256 circuit in ZoKrates syntax
   - Compiles circuit and analyzes constraints
   - Sets up built-in proving system
   - Generates witness, proof, and verification key

3. **Hash Checker Test**
   - Creates hash verification circuit
   - Performs same proving system setup
   - Generates all necessary artifacts

## Generated Files

### Circom
```
circom/
├── sha256/
│   └── results/
│       ├── sha256.r1cs
│       ├── sha256_cpp/
│       │   ├── sha256 (executable)
│       │   ├── witness.wtns
│       │   ├── proof.json
│       │   ├── verification_key.json
│       │   └── pot15_final.ptau
│       └── ...
└── hashChecker/
    └── results/
        └── calculate_hash_cpp/
            ├── calculate_hash (executable)
            ├── witness.wtns
            ├── proof.json
            ├── verification_key.json
            └── pot15_final.ptau
```

### Noir
```
noir/
├── sha256/
│   ├── src/main.nr
│   ├── Nargo.toml
│   ├── target/
│   │   ├── sha256.json
│   │   └── sha256_debug.json
│   └── input.json
└── hashChecker/
    ├── src/main.nr
    ├── Nargo.toml
    ├── target/
    │   ├── hashChecker.json
    │   └── hashChecker_debug.json
    └── input.json
```

### ZoKrates
```
zokrates/
├── sha256/
│   ├── sha256.zok
│   ├── input.json
│   ├── out
│   ├── out.r1cs
│   ├── proving.key
│   ├── verification.key
│   ├── witness
│   ├── proof.json
│   └── verifier.sol
└── hashChecker/
    ├── hashChecker.zok
    ├── input.json
    ├── out
    ├── out.r1cs
    ├── proving.key
    ├── verification.key
    ├── witness
    ├── proof.json
    └── verifier.sol
```

## Troubleshooting

### Common Issues

1. **Circom Build Failures**
   - Ensure Rust and Cargo are properly installed
   - Check that you have sufficient disk space for compilation
   - Verify C++ compiler is available

2. **Noir Installation Issues**
   - Ensure Rust toolchain is up to date
   - Try installing nargo manually: `cargo install --git https://github.com/noir-lang/noir.git noir-cli`

3. **ZoKrates Not Found**
   - Check PATH environment variable
   - Verify ZoKrates installation location
   - Consider using Docker alternative

4. **Permission Errors**
   - Ensure scripts have execute permissions: `chmod +x *.js`
   - Check write permissions in target directories

### Performance Notes

- **Circom**: Most comprehensive but slowest compilation
- **Noir**: Fastest compilation, focuses on ACIR generation
- **ZoKrates**: Moderate compilation speed, built-in proving system

## Customization

### Adding New Circuits
To add new test circuits:

1. Create circuit source files in the appropriate language
2. Add compilation and testing logic to the respective script
3. Update the main execution function

### Modifying Test Parameters
Edit the configuration section in each script to modify:
- Repository URLs
- Node.js version requirements
- Test input values
- Compilation flags

## Contributing

When adding new features or fixing issues:

1. Test with all three languages
2. Update this README with new information
3. Ensure backward compatibility
4. Add appropriate error handling

## License

This project follows the same license as the parent repository.

## Support

For issues specific to:
- **Circom**: Check [Circom documentation](https://docs.circom.io/)
- **Noir**: Check [Noir documentation](https://noir-lang.org/)
- **ZoKrates**: Check [ZoKrates documentation](https://zokrates.github.io/)

For script-specific issues, check the error messages and ensure all prerequisites are met.
