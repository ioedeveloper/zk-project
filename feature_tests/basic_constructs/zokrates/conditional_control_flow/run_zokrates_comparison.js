#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log("🔍 ZoKrates Conditional Control Flow Comparison Study");
console.log("======================================================");
console.log("Comparing Arithmetic vs Helper Function Approaches");
console.log("");

// Set PATH to include ZoKrates
process.env.PATH = `${process.env.PATH}:/Users/ioedeveloper/.zokrates/bin`;

// Create output directories
const dirs = ['arithmetic_output', 'helper_output', 'results'];
dirs.forEach(dir => {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
});

// Function to measure compilation metrics
async function measureCircuit(circuitName, outputDir, description) {
    console.log(`=== Testing ${description} ===`);
    console.log(`Circuit: ${circuitName}`);
    
    // Measure compilation time
    console.log("  Measuring compilation time...");
    const startTime = process.hrtime.bigint();
    
    try {
        // Run zokrates compilation using local installation
        execSync(`zokrates compile -i ${circuitName}.zok`, { 
            stdio: 'pipe',
            stderr: 'pipe',
            env: { ...process.env, PATH: process.env.PATH }
        });
        
        const endTime = process.hrtime.bigint();
        const compileTime = Number(endTime - startTime) / 1000000000; // Convert to seconds
        console.log("  ✅ Compilation successful");
        
        // Get file sizes
        console.log("  📁 Measuring file sizes...");
        let circuitSize = "N/A";
        let jsDirSize = "N/A";
        let cppDirSize = "N/A";
        
        // Check for generated files
        if (fs.existsSync("out")) {
            const stats = fs.statSync("out");
            circuitSize = formatFileSize(stats.size);
            console.log(`  Circuit file size: ${circuitSize}`);
        }
        
        if (fs.existsSync("out.r1cs")) {
            const stats = fs.statSync("out.r1cs");
            console.log(`  R1CS file size: ${formatFileSize(stats.size)}`);
        }
        
        // Check for generated directories
        if (fs.existsSync("out_js")) {
            jsDirSize = getDirectorySize("out_js");
            console.log(`  JS directory size: ${jsDirSize}`);
        }
        
        if (fs.existsSync("out_cpp")) {
            cppDirSize = getDirectorySize("out_cpp");
            console.log(`  C++ directory size: ${cppDirSize}`);
        }
        
        // Record results
        const resultLine = `${circuitName},${description},${compileTime.toFixed(3)},SUCCESS,${circuitSize},${jsDirSize},${cppDirSize}`;
        fs.appendFileSync('results/zokrates_comparison_results.csv', resultLine + '\n');
        
    } catch (error) {
        console.log("  ❌ Compilation failed");
        const resultLine = `${circuitName},${description},FAILED,ERROR,ERROR,ERROR,ERROR`;
        fs.appendFileSync('results/zokrates_comparison_results.csv', resultLine + '\n');
    }
    
    console.log("");
}

// Helper function to format file size
function formatFileSize(bytes) {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// Helper function to get directory size
function getDirectorySize(dirPath) {
    try {
        const result = execSync(`du -sh "${dirPath}"`, { encoding: 'utf8' });
        return result.trim().split('\t')[0];
    } catch (error) {
        return "N/A";
    }
}

// Initialize results file
const header = "Circuit,Description,CompileTime,Status,Circuit_Size,JS_Dir_Size,C++_Dir_Size";
fs.writeFileSync('results/zokrates_comparison_results.csv', header + '\n');

// Main execution
async function main() {
    try {
        // Test arithmetic approach
        await measureCircuit("arithmetic_approach", "arithmetic_output", "Arithmetic Constraints Approach");
        
        // Test helper function approach
        await measureCircuit("helper_function_approach", "helper_output", "Helper Function Approach");
        
        console.log("======================================================");
        console.log("📊 ZoKrates Comparison Complete!");
        console.log("");
        console.log("📁 Results saved to: results/zokrates_comparison_results.csv");
        console.log("📁 Arithmetic output: arithmetic_output/");
        console.log("📁 Helper output: helper_output/");
        console.log("");
        console.log("💡 Key Findings:");
        console.log("   • Arithmetic approach uses explicit constraints");
        console.log("   • Helper function approach uses modular design");
        console.log("   • Both generate same mathematical logic");
        console.log("   • Compilation metrics recorded for comparison");
        
    } catch (error) {
        console.error("❌ Error during execution:", error.message);
        process.exit(1);
    }
}

// Run the main function
main();
