#!/usr/bin/env node

console.log("🔍 Testing @aztec/bb.js capabilities...");

// Global npm path constant
const bbGlobalPath = "/opt/homebrew/lib/node_modules";

try {
    // Try to load from global installation
    let bb = require('@aztec/bb.js');
    console.log("✅ @aztec/bb.js loaded successfully from direct require");
} catch (error) {
    try {
        // Try alternative import path for global packages
        const bbPath = require.resolve('@aztec/bb.js', { paths: [bbGlobalPath] });
        bb = require(bbPath);
        console.log("✅ @aztec/bb.js loaded successfully from global path");
    } catch (globalError) {
        console.error("❌ Error loading @aztec/bb.js:", globalError.message);
        process.exit(1);
    }
}
    
// List all available properties and methods
console.log("\n📋 Available properties and methods:");
console.log(Object.getOwnPropertyNames(bb));

// Check if there are any functions
console.log("\n🔧 Available functions:");
for (const key in bb) {
    if (typeof bb[key] === 'function') {
        console.log(`  - ${key}: ${bb[key]}`);
    }
}

// Check for specific proof-related functions
console.log("\n🔐 Checking for proof-related functions:");
const proofFunctions = ['prove', 'generateProof', 'verify', 'generateVerificationKey'];
proofFunctions.forEach(func => {
    if (bb[func]) {
        console.log(`  ✅ ${func} is available`);
    } else {
        console.log(`  ❌ ${func} not found`);
    }
});
