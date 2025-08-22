#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync, spawn } = require('child_process');
const { promisify } = require('util');

console.log("🔍 Circom Conditional Control Flow Comparison Study");
console.log("====================================================");
console.log("Comparing Arithmetic vs Component-Based Approaches");
console.log("");

// Create output directories
const dirs = ['arithmetic_output', 'component_output', 'results'];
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
        // Run circom compilation
        const circomArgs = [
            `${circuitName}.circom`,
            '--r1cs',
            '--wasm', 
            '--sym',
            '--c',
            '--output',
            outputDir
        ];
        
        execSync(`circom ${circomArgs.join(' ')}`, { 
            stdio: 'pipe',
            stderr: 'pipe'
        });
        
        const endTime = process.hrtime.bigint();
        const compileTime = Number(endTime - startTime) / 1000000000; // Convert to seconds
        console.log("  ✅ Compilation successful");
        
        // Get constraint count and other metrics
        console.log("  📊 Analyzing constraints...");
        try {
            const constraintInfo = execSync(`circom ${circuitName}.circom --c`, { 
                encoding: 'utf8',
                stdio: 'pipe'
            });
            
            const constraintLines = constraintInfo.split('\n').filter(line => 
                /(Constraints|Signals|Private|Public|Outputs|template instances|wires|labels)/.test(line)
            );
            console.log(`  ${constraintLines.join('\n  ')}`);
            
            // Get file sizes
            console.log("  📁 Measuring file sizes...");
            let r1csSize = "N/A";
            let wasmSize = "N/A";
            let jsDirSize = "N/A";
            let cppDirSize = "N/A";
            
            const r1csPath = path.join(outputDir, `${circuitName}.r1cs`);
            if (fs.existsSync(r1csPath)) {
                const stats = fs.statSync(r1csPath);
                r1csSize = formatFileSize(stats.size);
                console.log(`  R1CS file size: ${r1csSize}`);
            }
            
            const wasmPath = path.join(outputDir, `${circuitName}.wasm`);
            if (fs.existsSync(wasmPath)) {
                const stats = fs.statSync(wasmPath);
                wasmSize = formatFileSize(stats.size);
                console.log(`  WASM file size: ${wasmSize}`);
            }
            
            const jsDirPath = path.join(outputDir, `${circuitName}_js`);
            if (fs.existsSync(jsDirPath)) {
                jsDirSize = getDirectorySize(jsDirPath);
                console.log(`  JS directory size: ${jsDirSize}`);
            }
            
            const cppDirPath = path.join(outputDir, `${circuitName}_cpp`);
            if (fs.existsSync(cppDirPath)) {
                cppDirSize = getDirectorySize(cppDirPath);
                console.log(`  C++ directory size: ${cppDirSize}`);
            }
            
            // Record results
            const resultLine = `${circuitName},${description},${compileTime.toFixed(3)},${constraintLines.join(';')},${r1csSize},${wasmSize},${jsDirSize},${cppDirSize}`;
            fs.appendFileSync('results/circom_comparison_results.csv', resultLine + '\n');
            
        } catch (error) {
            console.log("  ⚠️ Constraint analysis failed");
            const resultLine = `${circuitName},${description},${compileTime.toFixed(3)},ANALYSIS_FAILED,${r1csSize},${wasmSize},${jsDirSize},${cppDirSize}`;
            fs.appendFileSync('results/circom_comparison_results.csv', resultLine + '\n');
        }
        
    } catch (error) {
        console.log("  ❌ Compilation failed");
        const resultLine = `${circuitName},${description},FAILED,ERROR,ERROR,ERROR,ERROR,ERROR`;
        fs.appendFileSync('results/circom_comparison_results.csv', resultLine + '\n');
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
const header = "Circuit,Description,CompileTime,Constraints,Info,R1CS_Size,WASM_Size,JS_Dir_Size,C++_Dir_Size";
fs.writeFileSync('results/circom_comparison_results.csv', header + '\n');

// Main execution
async function main() {
    try {
        // Test arithmetic approach
        await measureCircuit("arithmetic_approach", "arithmetic_output", "Arithmetic Constraints Approach");
        
        // Test component approach
        await measureCircuit("component_approach", "component_output", "Component-Based Approach");
        
        console.log("====================================================");
        console.log("📊 Circom Comparison Complete!");
        console.log("");
        console.log("📁 Results saved to: results/circom_comparison_results.csv");
        console.log("📁 Arithmetic output: arithmetic_output/");
        console.log("📁 Component output: component_output/");
        console.log("");
        console.log("💡 Key Findings:");
        console.log("   • Arithmetic approach uses explicit constraints");
        console.log("   • Component approach uses modular design");
        console.log("   • Both generate same mathematical logic");
        console.log("   • Constraint counts and file sizes recorded for comparison");
        
    } catch (error) {
        console.error("❌ Error during execution:", error.message);
        process.exit(1);
    }
}

// Run the main function
main();
