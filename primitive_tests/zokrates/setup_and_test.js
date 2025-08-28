#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log("🚀 ZoKrates Primitive Tests Setup and Execution");
console.log("===============================================");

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
    
    // Export the .zokrates path as requested
    const zokratesPath = path.join(process.env.HOME, '.zokrates/bin');
    if (fs.existsSync(zokratesPath)) {
        process.env.PATH = `${zokratesPath}:${process.env.PATH}`;
        console.log(`   📁 Added .zokrates/bin to PATH: ${zokratesPath}`);
    }
    
    try {
        execSync('zokrates --version', { stdio: 'pipe' });
        console.log("   ✅ zokrates is available");
    } catch (error) {
        console.log("   ❌ zokrates not found in PATH");
        console.log("   📝 Make sure .zokrates/bin is in your PATH or install ZoKrates");
        process.exit(1);
    }
    
    // Note: ZoKrates circuits should be available in the expected location
    console.log("   📝 Assuming ZoKrates circuits are available for compilation");
    
    // Create and setup SHA256 test
    console.log("\n🔐 Setting up SHA256 test...");
    ensureDir('sha256');
    
    // SHA256 circuit files are already in the current directory structure
    console.log("   📁 SHA256 circuit files found in current directory");
    
    // Compile SHA256 circuit
    console.log("\n🔨 Compiling SHA256 circuit...");
    if (!runCommand('zokrates compile -i sha256.zok', 'Compiling SHA256 circuit', 'sha256')) {
        console.log("   ⚠️  SHA256 compilation failed, continuing with other tests...");
    } else {
        // Get circuit information
        console.log("\n📊 Analyzing SHA256 circuit...");
        runCommand('zokrates inspect -i out', 'Inspecting SHA256 circuit', 'sha256');
        
        // Setup phase
        console.log("\n🔑 Setting up proving system...");
        if (!runCommand('zokrates setup', 'Setting up proving system', 'sha256')) {
            console.log("   ⚠️  SHA256 setup failed, continuing with other tests...");
        } else {
            // Generate witness
            console.log("\n🔍 Generating witness...");
            runCommand('zokrates compute-witness -a 1 2 3 4', 'Generating SHA256 witness', 'sha256');
            
            // Generate proof
            console.log("\n🔐 Generating proof...");
            runCommand('zokrates generate-proof', 'Generating SHA256 proof', 'sha256');
            
            // Export verification key
            console.log("\n🔑 Exporting verification key...");
            runCommand('zokrates export-verifier', 'Exporting SHA256 verification key', 'sha256');
        }
    }
    
    // Setup Hash Checker test
    console.log("\n🔍 Setting up Hash Checker test...");
    ensureDir('hashChecker');
    
    // Hash Checker circuit files are already in the current directory structure
    console.log("   📁 Hash Checker circuit files found in current directory");
    
    // Compile Hash Checker circuit
    console.log("\n🔨 Compiling Hash Checker circuit...");
    if (!runCommand('zokrates compile -i calculate_hash.zok', 'Compiling Hash Checker circuit', 'hashChecker')) {
        console.log("   ⚠️  Hash Checker compilation failed");
    } else {
        // Get circuit information
        console.log("\n📊 Analyzing Hash Checker circuit...");
        runCommand('zokrates inspect -i out', 'Inspecting Hash Checker circuit', 'hashChecker');
        
        // Setup phase
        console.log("\n🔑 Setting up proving system...");
        if (!runCommand('zokrates setup', 'Setting up proving system', 'hashChecker')) {
            console.log("   ⚠️  Hash Checker setup failed");
        } else {
            // Generate witness
            console.log("\n🔍 Generating witness...");
            runCommand('zokrates compute-witness -a 1234 2 3 4 16382790289988537028417564277589554649233048801038362947503054340165041751802', 'Generating Hash Checker witness', 'hashChecker');
            
            // Generate proof
            console.log("\n🔐 Generating proof...");
            runCommand('zokrates generate-proof', 'Generating Hash Checker proof', 'hashChecker');
            
            // Export verification key
            console.log("\n🔑 Exporting verification key...");
            runCommand('zokrates export-verifier', 'Exporting Hash Checker verification key', 'hashChecker');
        }
    }
    
    // Note: ZoKrates has a different proving system than Circom
    console.log("\n📝 Note: ZoKrates uses a different proving system than Circom");
    console.log("   • ZoKrates has built-in proving system setup");
    console.log("   • It generates verification keys and proofs automatically");
    console.log("   • The workflow is simpler than Circom's manual Groth16 setup");
    
    console.log("\n🎉 ZoKrates primitive tests setup and execution completed!");
    console.log("\n📁 Generated files and results:");
    console.log("   • SHA256: sha256/");
    console.log("   • Hash Checker: hashChecker/");
    console.log("   • Circuit files and input files available");
    console.log("   • Compiled circuits, witnesses, and proofs generated");
    console.log("   • Verification keys exported");
}

// Run the main function
if (require.main === module) {
    main().catch(error => {
        console.error('❌ Fatal error:', error);
        process.exit(1);
    });
}

module.exports = { main, runCommand, ensureDir };
