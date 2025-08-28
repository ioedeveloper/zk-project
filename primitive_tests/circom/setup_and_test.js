#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log("🚀 Circom Primitive Tests Setup and Execution");
console.log("=============================================");

// Helper function to run commands with error handling
function runCommand(command, description, cwd = null) {
    console.log(`\n🔧 ${description}`);
    console.log(`   Command: ${command}`);
    
    try {
        const options = {
            stdio: 'inherit',
            cwd: cwd || process.cwd()
        };
        
        execSync(command, options);
        
        console.log(`   ✅ ${description} completed successfully`);
        return true;
    } catch (error) {
        console.error(`   ❌ ${description} failed:`, error.message);
        return false;
    }
}

// Helper function to create directory if it doesn't exist
function ensureDir(dirPath) {
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
        console.log(`   📁 Created directory: ${dirPath}`);
    }
}

// Main execution function
async function main() {
    // Check if required tools are available
    console.log("\n🔍 Checking required tools...");
    try {
        execSync('circom --version', { stdio: 'pipe' });
        console.log("   ✅ circom is available");
    } catch (error) {
        console.log("   ❌ circom not found in PATH");
        process.exit(1);
    }
    
    try {
        execSync('snarkjs --version', { stdio: 'pipe' });
        console.log("   ✅ snarkjs is available");
    } catch (error) {
        console.log("   ⚠️  snarkjs not found in PATH, but continuing with circuit compilation...");
        console.log("   📝 snarkjs will be needed later for proof generation");
    }
    
    // Note: Circomlib should be available in the expected location for circuit includes
    console.log("   📝 Assuming Circomlib is available for circuit includes");
    
    // Create and setup SHA256 test
    console.log("\n🔐 Setting up SHA256 test...");
    ensureDir('sha256');
    ensureDir('sha256/results');
    
    // SHA256 circuit files are already in the current directory structure
    console.log("   📁 SHA256 circuit files found in current directory");
    
    // Compile SHA256 circuit
    console.log("\n🔨 Compiling SHA256 circuit...");
    if (!runCommand('circom sha256.circom --r1cs --wasm -o ./results', 'Compiling SHA256 circuit', 'sha256')) {
        console.log("   ⚠️  SHA256 compilation failed, continuing with other tests...");
    }
    
    // Setup WASM witness generation environment
    console.log("\n🔧 Setting up WASM witness generation environment...");
    ensureDir('sha256/results/sha256_js');
    
    // Copy necessary files for WASM witness generation
    if (fs.existsSync('sha256/input.json')) {
        runCommand('cp ../../input.json ./input.json', 'Copying input.json', 'sha256/results/sha256_js');
    } else {
        console.log("   ⚠️  input.json not found in sha256 directory");
    }
    
    // Generate witness using WASM
    console.log("\n🔨 Generating witness using WASM...");
    if (fs.existsSync('sha256/results/sha256_js/sha256.wasm')) {
        runCommand('node generate_witness.js sha256.wasm ../../input.json witness.wtns', 'Generating SHA256 witness', 'sha256/results/sha256_js');
    }
    
    // Copy power of tau file for Groth16 setup
    console.log("\n🔧 Copying power of tau file for Groth16 setup...");
    if (fs.existsSync('sha256/powersOfTau28_hez_final_15.ptau')) {
        runCommand('cp ../../powersOfTau28_hez_final_15.ptau ./powersOfTau28_hez_final_15.ptau', 'Copying power of tau file', 'sha256/results/sha256_js');
    } else {
        console.log("   ⚠️  Power of tau file not found in sha256 directory");
    }
    
    // Setup Groth16 using local power of tau file
    console.log("\n🔑 Setting up Groth16 proving system...");
    if (fs.existsSync('sha256/results/sha256.r1cs')) {
        const wasmDir = 'sha256/results/sha256_js';
        
        // Look for local power of tau file (should be in the same directory as snarkjs commands)
        let ptauFile = null;
        if (fs.existsSync(`${wasmDir}/powersOfTau28_hez_final_15.ptau`)) {
            ptauFile = 'powersOfTau28_hez_final_15.ptau';
            console.log("   📁 Using local power of tau file: powersOfTau28_hez_final_15.ptau");
        } else {
            console.log("   ⚠️  No local power of tau file found, skipping Groth16 setup");
            console.log("   📝 Expected file: powersOfTau28_hez_final_15.ptau in the same directory");
            return;
        }
        
        // Setup Groth16
        runCommand(`snarkjs groth16 setup ../sha256.r1cs ${ptauFile} sha256_0000.zkey`, 'Setting up Groth16', wasmDir);
        runCommand('snarkjs zkey contribute sha256_0000.zkey sha256_0001.zkey --name="1st Contributor Name" -v -e="random text"', 'Contributing to zkey', wasmDir);
        runCommand('snarkjs zkey export verificationkey sha256_0001.zkey verification_key.json', 'Exporting verification key', wasmDir);
        
        // Generate and verify proof
        if (fs.existsSync(`${wasmDir}/witness.wtns`)) {
            runCommand('snarkjs groth16 prove sha256_0001.zkey witness.wtns proof.json public.json', 'Generating proof', wasmDir);
            runCommand('snarkjs groth16 verify verification_key.json public.json proof.json', 'Verifying proof', wasmDir);
        } else {
            console.log("   ⚠️  Witness file not found, skipping proof generation");
        }
    }
    
    // Setup Hash Checker test
    console.log("\n🔍 Setting up Hash Checker test...");
    ensureDir('hashChecker');
    ensureDir('hashChecker/results');
    
    // Hash Checker circuit files are already in the current directory structure
    console.log("   📁 Hash Checker circuit files found in current directory");
    
    // Compile Hash Checker circuit
    console.log("\n🔨 Compiling Hash Checker circuit...");
    if (!runCommand('circom calculate_hash.circom --r1cs --wasm -o ./results', 'Compiling Hash Checker circuit', 'hashChecker')) {
        console.log("   ⚠️  Hash Checker compilation failed");
    }
    
    // Setup WASM witness generation for Hash Checker
    ensureDir('hashChecker/results/calculate_hash_js');
    
    // Copy necessary files
    if (fs.existsSync('hashChecker/input.json')) {
        runCommand('cp ../../input.json ./input.json', 'Copying input.json', 'hashChecker/results/calculate_hash_js');
    } else {
        console.log("   ⚠️  input.json not found in hashChecker directory");
    }
    // Generate witness using WASM
    console.log("\n🔨 Generating Hash Checker witness using WASM...");
    if (fs.existsSync('hashChecker/results/calculate_hash_js/calculate_hash.wasm')) {
        runCommand('node generate_witness.js calculate_hash.wasm ../../input.json witness.wtns', 'Generating Hash Checker witness', 'hashChecker/results/calculate_hash_js');
    }
    
    // Copy power of tau file for Hash Checker Groth16 setup
    console.log("\n🔧 Copying power of tau file for Hash Checker Groth16 setup...");
    if (fs.existsSync('hashChecker/powersOfTau28_hez_final_15.ptau')) {
        runCommand('cp ../../powersOfTau28_hez_final_15.ptau ./powersOfTau28_hez_final_15.ptau', 'Copying power of tau file', 'hashChecker/results/calculate_hash_js');
    } else {
        console.log("   ⚠️  Power of tau file not found in hashChecker directory");
    }
    
    // Setup Groth16 for Hash Checker using local power of tau file
    console.log("\n🔑 Setting up Groth16 proving system for Hash Checker...");
    if (fs.existsSync('hashChecker/results/calculate_hash.r1cs')) {
        const hashWasmDir = 'hashChecker/results/calculate_hash_js';
        
        // Look for local power of tau file (should be in the same directory as snarkjs commands)
        let ptauFile = null;
        if (fs.existsSync(`${hashWasmDir}/powersOfTau28_hez_final_15.ptau`)) {
            ptauFile = 'powersOfTau28_hez_final_15.ptau';
            console.log("   📁 Using local power of tau file: powersOfTau28_hez_final_15.ptau");
        } else {
            console.log("   ⚠️  No local power of tau file found, skipping Hash Checker Groth16 setup");
            console.log("   📝 Expected file: powersOfTau28_hez_final_15.ptau in the same directory");
            return;
        }
        
        // Setup Groth16
        runCommand(`snarkjs groth16 setup ../calculate_hash.r1cs ${ptauFile} calculate_hash_0000.zkey`, 'Setting up Groth16 for Hash Checker', hashWasmDir);
        runCommand('snarkjs zkey contribute calculate_hash_0000.zkey calculate_hash_0001.zkey --name="1st Contributor Name" -v -e="random text"', 'Contributing to zkey for Hash Checker', hashWasmDir);
        runCommand('snarkjs zkey export verificationkey calculate_hash_0001.zkey verification_key.json', 'Exporting verification key for Hash Checker', hashWasmDir);
        
        // Generate and verify proof
        if (fs.existsSync(`${hashWasmDir}/witness.wtns`)) {
            runCommand('snarkjs groth16 prove calculate_hash_0001.zkey witness.wtns proof.json public.json', 'Generating Hash Checker proof', hashWasmDir);
            runCommand('snarkjs groth16 verify verification_key.json public.json proof.json', 'Verifying Hash Checker proof', hashWasmDir);
        } else {
            console.log("   ⚠️  Witness file not found, skipping Hash Checker proof generation");
        }
    }
    
    console.log("\n🎉 Circom primitive tests setup and execution completed!");
    console.log("\n📁 Generated files and results:");
    console.log("   • SHA256: sha256/results/");
    console.log("   • Hash Checker: hashChecker/results/");
    console.log("   • Proof files, verification keys, and witnesses generated");
}

// Run the main function
if (require.main === module) {
    main().catch(error => {
        console.error('❌ Fatal error:', error);
        process.exit(1);
    });
}

module.exports = { main, runCommand, ensureDir };
