#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log("🔍 Circom Field Overflow Edge Case Test");
console.log("======================================");
console.log("Testing Field Overflow Handling");
console.log("");

// Create output and results directories
const dirs = ['output', 'output/field_overflow_output', 'output/loop_constraint_infinity_output', 'results'];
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
            const constraintInfo = execSync(`circom ${circuitName}.circom --r1cs --inspect --output ${outputDir}`, { 
                encoding: 'utf8',
                stdio: 'pipe'
            });
            
            const constraintLines = constraintInfo.split('\n').filter(line => 
                /(non-linear constraints|linear constraints|public inputs|public outputs|wires|labels)/.test(line)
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
            
            console.log(`  ✅ Files generated in ${outputDir}/`);
            
            // Record results
            const resultLine = `${circuitName},${description},${compileTime.toFixed(3)},${cleanConstraintLines.join(';')},${r1csSize},${wasmSize},${jsDirSize},${cppDirSize}`;
            fs.appendFileSync('results/circom_edge_case_results.csv', resultLine + '\n');
            
        } catch (error) {
            console.log("  ⚠️ Constraint analysis failed");
            const resultLine = `${circuitName},${description},${compileTime.toFixed(3)},ANALYSIS_FAILED,${r1csSize},${wasmSize},${jsDirSize},${cppDirSize}`;
            fs.appendFileSync('results/circom_edge_case_results.csv', resultLine + '\n');
        }
        
    } catch (error) {
        console.log("  ❌ Compilation failed");
        
        // Try to get more detailed error information
        let errorDetails = "COMPILATION_FAILED";
        try {
            // Run circom with verbose output to capture error details
            const errorOutput = execSync(`circom ${circuitName}.circom --r1cs --wasm --sym --c --output ${outputDir} 2>&1`, { 
                encoding: 'utf8',
                stdio: 'pipe'
            });
        } catch (verboseError) {
            // Extract error message from stderr or stdout
            if (verboseError.stderr) {
                errorDetails = verboseError.stderr.toString()
                    .replace(/\x1b\[[0-9;]*m/g, '') // Remove ANSI color codes
                    .replace(/\u001b\[[0-9;]*m/g, '') // Remove ANSI color codes (alternative)
                    .replace(/\n/g, '; ')
                    .replace(/\r/g, '')
                    .substring(0, 200);
            } else if (verboseError.stdout) {
                errorDetails = verboseError.stdout.toString()
                    .replace(/\x1b\[[0-9;]*m/g, '') // Remove ANSI color codes
                    .replace(/\u001b\[[0-9;]*m/g, '') // Remove ANSI color codes (alternative)
                    .replace(/\n/g, '; ')
                    .replace(/\r/g, '')
                    .substring(0, 200);
            } else {
                errorDetails = verboseError.message.substring(0, 200);
            }
        }
        
        console.log(`  📝 Error details: ${errorDetails}`);
        const resultLine = `${circuitName},${description},FAILED,${errorDetails},ERROR,ERROR,ERROR,ERROR`;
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
                // Test field overflow approach
        await measureCircuit("field_overflow", "output/field_overflow_output", "Field Overflow Edge Case");
        
        // Test loop constraint infinity approach
        await measureCircuit("loop_constraint_infinity", "output/loop_constraint_infinity_output", "Loop Constraint Infinity Edge Case");
        
        console.log("======================================");
        console.log("📊 Circom Field Overflow Test Complete!");
        console.log("");
        console.log("📁 Results saved to: results/circom_edge_case_results.csv");
        console.log("📁 Field overflow output: output/field_overflow_output/");
        console.log("📁 Loop constraint infinity output: output/loop_constraint_infinity_output/");
        console.log("");
        console.log("💡 Key Findings:");
        console.log("   • Field overflow tests bn128 curve prime field boundary conditions");
        console.log("   • Loop constraint infinity tests loop-based constraint generation near field limits");
        console.log("   • Tests accumulation operations that could overflow in loops");
        console.log("   • Constraint counts and file sizes recorded for comparison");
        
    } catch (error) {
        console.error("❌ Error during execution:", error.message);
        process.exit(1);
    }
}

// Run the main function
main();
