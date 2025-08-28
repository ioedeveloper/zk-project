#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync, spawn } = require('child_process');
const { promisify } = require('util');

console.log("🔍 Circom Conditional Control Flow Comparison Study");
console.log("====================================================");
console.log("Comparing Arithmetic vs Component-Based vs Native If-Else Approaches");
console.log("");

// Create output directories
const dirs = ['output/arithmetic_output', 'output/component_output', 'results'];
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
        
        const result = execSync(`circom ${circomArgs.join(' ')}`, { 
            stdio: 'pipe',
            stderr: 'pipe',
            encoding: 'utf8'
        });
        
        const endTime = process.hrtime.bigint();
        const compileTime = Number(endTime - startTime) / 1000000000; // Convert to seconds
        console.log("  ✅ Compilation successful");
        
        // Get constraint count and other metrics
        console.log("  📊 Analyzing constraints...");
        try {
            const constraintInfo = execSync(`circom ${circuitName}.circom --r1cs --inspect --output ${outputDir}`, { 
                encoding: 'utf8',
                stdio: 'pipe'
            });
            
            const constraintLines = constraintInfo.split('\n').filter(line => 
                /(non-linear constraints|linear constraints|public inputs|public outputs|wires|labels|template instances)/.test(line)
            );
            console.log(`  ${constraintLines.join('\n  ')}`);
            
            // Clean constraint info for CSV (remove ANSI codes)
            const cleanConstraintLines = constraintLines.map(line => 
                line.replace(/\x1b\[[0-9;]*m/g, '').replace(/\u001b\[[0-9;]*m/g, '')
            );
            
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
            
            // Record results - ensure 9 columns to match header
            const resultLine = `${circuitName},${description},${compileTime.toFixed(3)},${cleanConstraintLines.join(';')},,${r1csSize},${wasmSize},${jsDirSize},${cppDirSize}`;
            fs.appendFileSync('results/circom_comparison_results.csv', resultLine + '\n');
            
        } catch (error) {
            console.log("  ⚠️ Constraint analysis failed");
            
            // Extract error message for constraint analysis
            let errorMessage = "Constraint analysis failed";
            if (error.stderr) {
                errorMessage = error.stderr.toString().trim();
            } else if (error.message) {
                errorMessage = error.message;
            }
            
            // Clean up error message for CSV (remove newlines, quotes, and ANSI color codes)
            errorMessage = errorMessage
                .replace(/\n/g, '; ')
                .replace(/"/g, '""')
                .replace(/\x1b\[[0-9;]*m/g, '') // Remove ANSI color codes
                .replace(/\u001b\[[0-9;]*m/g, ''); // Remove alternative ANSI codes
            
            const resultLine = `${circuitName},${description},${compileTime.toFixed(3)},ANALYSIS_FAILED,${errorMessage},${r1csSize},${wasmSize},${jsDirSize},${cppDirSize}`;
            fs.appendFileSync('results/circom_comparison_results.csv', resultLine + '\n');
        }
        
    } catch (error) {
        console.log("  ❌ Compilation failed");
        
        // Extract error message from stderr
        let errorMessage = "Compilation failed";
        if (error.stderr) {
            errorMessage = error.stderr.toString().trim();
        } else if (error.stdout) {
            errorMessage = error.stdout.toString().trim();
        } else if (error.message) {
            errorMessage = error.message;
        }
        
        // Try to get more specific error information by running circom with verbose output
        try {
            const verboseResult = execSync(`circom ${circuitName}.circom --r1cs --wasm --sym 2>&1`, { 
                encoding: 'utf8',
                stdio: 'pipe'
            });
            // If this succeeds, the error was elsewhere; if it fails, we get the actual error
        } catch (verboseError) {
            if (verboseError.stderr) {
                errorMessage = verboseError.stderr.toString().trim();
            } else if (verboseError.stdout) {
                errorMessage = verboseError.stdout.toString().trim();
            }
        }
        
        // Clean up error message for CSV (remove newlines, quotes, and ANSI color codes)
        errorMessage = errorMessage
            .replace(/\n/g, '; ')
            .replace(/"/g, '""')
            .replace(/\x1b\[[0-9;]*m/g, '') // Remove ANSI color codes
            .replace(/\u001b\[[0-9;]*m/g, ''); // Remove alternative ANSI codes
        
        // Record error details for academic paper analysis - ensure 9 columns to match header
        const resultLine = `${circuitName},${description},0.000,COMPILATION_FAILED,${errorMessage},N/A,N/A,N/A,N/A`;
        fs.appendFileSync('results/circom_comparison_results.csv', resultLine + '\n');
        
        console.log(`  📝 Error recorded: ${errorMessage.substring(0, 100)}${errorMessage.length > 100 ? '...' : ''}`);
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
        await measureCircuit("arithmetic_approach", "output/arithmetic_output", "Arithmetic Constraints Approach");
        
        // Test component approach
        await measureCircuit("component_approach", "output/component_output", "Component-Based Approach");

        // Test native if-else approach
        await measureCircuit("native_if_else_attempt", "output/native_if_else_attempt", "Native If-Else Attempt");
        
        // Test native if-else with vars approach
        await measureCircuit("native_if_else_vars", "output/native_if_else_vars", "Native If-Else With Vars");
        
        console.log("====================================================");
        console.log("📊 Circom Comparison Complete!");
        console.log("");
        console.log("📁 Results saved to: results/circom_comparison_results.csv");
        console.log("📁 Arithmetic output: output/arithmetic_output/");
        console.log("📁 Component output: output/component_output/");
        console.log("📁 Native If-Else output: output/native_if_else_attempt/");
        console.log("📁 Native If-Else Vars output: output/native_if_else_vars/");
    } catch (error) {
        console.error("❌ Error during execution:", error.message);
        process.exit(1);
    }
}

// Run the main function
main();
