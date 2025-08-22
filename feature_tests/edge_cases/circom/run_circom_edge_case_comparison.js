#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log("🔍 Circom Edge Case Comparison Study");
console.log("=====================================");
console.log("Comparing Edge Case Handling Approaches");
console.log("");

// Create output directories
const dirs = ['overflow_output', 'recursive_output', 'constraint_output', 'results'];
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
            fs.appendFileSync('results/circom_edge_case_results.csv', resultLine + '\n');
            
        } catch (error) {
            console.log("  ⚠️ Constraint analysis failed");
            const resultLine = `${circuitName},${description},${compileTime.toFixed(3)},ANALYSIS_FAILED,${r1csSize},${wasmSize},${jsDirSize},${cppDirSize}`;
            fs.appendFileSync('results/circom_edge_case_results.csv', resultLine + '\n');
        }
        
    } catch (error) {
        console.log("  ❌ Compilation failed");
        const resultLine = `${circuitName},${description},FAILED,ERROR,ERROR,ERROR,ERROR,ERROR`;
        fs.appendFileSync('results/circom_edge_case_results.csv', resultLine + '\n');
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
fs.writeFileSync('results/circom_edge_case_results.csv', header + '\n');

// Main execution
async function main() {
    try {
        // Test overflow handling approach
        await measureCircuit("overflow_handling", "overflow_output", "Overflow Handling Edge Cases");
        
        // Test recursive components approach
        await measureCircuit("recursive_components", "recursive_output", "Recursive Components Edge Cases");
        
        // Test constraint complexity approach
        await measureCircuit("constraint_complexity", "constraint_output", "Constraint Complexity Edge Cases");
        
        console.log("=====================================");
        console.log("📊 Circom Edge Case Comparison Complete!");
        console.log("");
        console.log("📁 Results saved to: results/circom_edge_case_results.csv");
        console.log("📁 Overflow output: overflow_output/");
        console.log("📁 Recursive output: recursive_output/");
        console.log("📁 Constraint output: constraint_output/");
        console.log("");
        console.log("💡 Key Findings:");
        console.log("   • Overflow handling tests field arithmetic edge cases");
        console.log("   • Recursive components test deep nesting and circular dependency prevention");
        console.log("   • Constraint complexity tests high-degree polynomial constraints");
        console.log("   • All edge cases implement challenging scenarios for constraint generation");
        console.log("   • Constraint counts and file sizes recorded for comparison");
        
    } catch (error) {
        console.error("❌ Error during execution:", error.message);
        process.exit(1);
    }
}

// Run the main function
main();
