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

// Create output and results directories
const dirs = ['output', 'output/arithmetic_approach_output', 'output/native_if_else_approach_output', 'results'];
dirs.forEach(dir => {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
});

// Function to measure compilation metrics
async function measureCircuit(circuitName, description) {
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
        
        // Check for generated files and analyze constraints
        let constraintInfo = "No constraint data available";
        
        if (fs.existsSync("out")) {
            const stats = fs.statSync("out");
            circuitSize = formatFileSize(stats.size);
            console.log(`  Circuit file size: ${circuitSize}`);
        }
        
        if (fs.existsSync("out.r1cs")) {
            const stats = fs.statSync("out.r1cs");
            const r1csSize = formatFileSize(stats.size);
            console.log(`  R1CS file size: ${r1csSize}`);
            
            // Extract constraint information from R1CS file using ZoKrates tools
            try {
                // Use zokrates inspect to get detailed constraint information
                const inspectResult = execSync(`zokrates inspect -i out`, { 
                    encoding: 'utf8',
                    stdio: 'pipe',
                    stderr: 'pipe'
                });
                
                console.log("  📊 ZoKrates inspect output:");
                console.log(inspectResult);
                
                // Parse the inspect output for constraint information
                const lines = inspectResult.split('\n');
                let constraintCount = null;
                let variableCount = null;
                
                for (const line of lines) {
                    // Look for constraint count (ZoKrates format: "constraint_count: X")
                    if (line.includes('constraint_count:')) {
                        const constraintMatch = line.match(/constraint_count:\s*(\d+)/);
                        if (constraintMatch) {
                            constraintCount = constraintMatch[1];
                        }
                    }
                    
                    // Look for variable count (if available)
                    if (line.includes('variables:')) {
                        const variableMatch = line.match(/variables:\s*(\d+)/);
                        if (variableMatch) {
                            variableCount = variableMatch[1];
                        }
                    }
                }
                
                if (constraintCount) {
                    constraintInfo = `Constraints:${constraintCount}`;
                    if (variableCount) {
                        constraintInfo += ` Variables:${variableCount}`;
                    }
                    constraintInfo += ` R1CS:${r1csSize}`;
                    
                    console.log(`  📊 Constraints: ${constraintCount}`);
                    if (variableCount) {
                        console.log(`  📊 Variables: ${variableCount}`);
                    }
                    console.log(`  📊 R1CS Size: ${r1csSize}`);
                } else {
                    // If we can't parse constraints, still show R1CS info
                    constraintInfo = `R1CS:${r1csSize} (constraints not parsed)`;
                    console.log(`  📊 R1CS Size: ${r1csSize}`);
                    console.log(`  ⚠️ Could not parse constraint count from inspect output`);
                }
                
            } catch (inspectError) {
                console.log(`  ❌ ZoKrates inspect failed: ${inspectError.message}`);
                constraintInfo = `R1CS:${r1csSize} (inspect failed)`;
                console.log(`  📊 R1CS Size: ${r1csSize}`);
            }
        }
        
        // Copy generated files to output directory
        console.log("  📁 Copying files to output directory...");
        const outputDir = `output/${circuitName}_output`;
        if (!fs.existsSync(outputDir)) {
            fs.mkdirSync(outputDir, { recursive: true });
        }
        
        // Copy R1CS file
        if (fs.existsSync("out.r1cs")) {
            fs.copyFileSync("out.r1cs", `${outputDir}/out.r1cs`);
        }
        
        // Copy circuit file
        if (fs.existsSync("out")) {
            fs.copyFileSync("out", `${outputDir}/out`);
        }
        
        // Copy JS directory if it exists
        if (fs.existsSync("out_js")) {
            execSync(`cp -r out_js ${outputDir}/`);
        }
        
        // Copy C++ directory if it exists
        if (fs.existsSync("out_cpp")) {
            execSync(`cp -r out_cpp ${outputDir}/`);
        }
        
        console.log(`  ✅ Files copied to ${outputDir}/`);
        
        // Clean up temporary files from current directory
        console.log("  🧹 Cleaning up temporary files...");
        if (fs.existsSync("out.r1cs")) {
            fs.unlinkSync("out.r1cs");
        }
        if (fs.existsSync("out")) {
            fs.unlinkSync("out");
        }
        if (fs.existsSync("out_js")) {
            execSync(`rm -rf out_js`);
        }
        if (fs.existsSync("out_cpp")) {
            execSync(`rm -rf out_cpp`);
        }
        console.log("  ✅ Temporary files cleaned up");
        
        // Record results
        const resultLine = `${circuitName},${description},${compileTime.toFixed(3)},SUCCESS,${constraintInfo},${circuitSize}`;
        fs.appendFileSync('results/zokrates_comparison_results.csv', resultLine + '\n');
        
    } catch (error) {
        console.log("  ❌ Compilation failed");
        
        // Try to get detailed error message from ZoKrates
        let errorMessage = "Compilation failed";
        try {
            const errorResult = execSync(`zokrates compile -i ${circuitName}.zok`, { 
                encoding: 'utf8',
                stdio: 'pipe',
                stderr: 'pipe',
                env: { ...process.env, PATH: process.env.PATH }
            });
        } catch (detailedError) {
            if (detailedError.stderr) {
                errorMessage = detailedError.stderr.replace(/\n/g, ' ').replace(/,/g, ';').trim();
            } else if (detailedError.stdout) {
                errorMessage = detailedError.stdout.replace(/\n/g, ' ').replace(/,/g, ';').trim();
            }
        }
        
        console.log(`  📝 Error details: ${errorMessage}`);
        const resultLine = `${circuitName},${description},0.000,FAILED,"${errorMessage}",ERROR`;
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
const header = "Circuit,Description,CompileTime,Status,ConstraintInfo,Circuit_Size";
fs.writeFileSync('results/zokrates_comparison_results.csv', header + '\n');

// Main execution
async function main() {
    try {
        // Test arithmetic approach
        await measureCircuit("arithmetic_approach", "Arithmetic Constraints Approach");
        
        // Test native if-else approach
        await measureCircuit("native_if_else_approach", "Native If-Else Approach");
        
        console.log("======================================================");
        console.log("📊 ZoKrates Comparison Complete!");
        console.log("");
        console.log("📁 Results saved to: results/zokrates_comparison_results.csv");
        console.log("📁 Arithmetic output: output/arithmetic_approach_output/");
        console.log("📁 Native If-Else output: output/native_if_else_approach_output/");
        
    } catch (error) {
        console.error("❌ Error during execution:", error.message);
        process.exit(1);
    }
}

// Run the main function
main();
