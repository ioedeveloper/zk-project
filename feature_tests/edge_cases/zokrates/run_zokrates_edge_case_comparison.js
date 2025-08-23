#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log("🔍 ZoKrates Edge Case Comparison Study");
console.log("=======================================");
console.log("Comparing Edge Case Handling Approaches");
console.log("Testing: Field Overflow, Loop Constraint Infinity, Division by Zero");
console.log("");

// Set PATH to include ZoKrates
process.env.PATH = `${process.env.PATH}:/Users/ioedeveloper/.zokrates/bin`;

// Create output and results directories
const dirs = ['output', 'output/field_overflow_output', 'output/loop_constraint_infinity_output', 'output/division_by_zero_output', 'results'];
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
            
            // Try to extract constraint information from R1CS file
            try {
                // Use zokrates inspect to get constraint information
                const inspectResult = execSync(`zokrates inspect -i out`, { 
                    encoding: 'utf8',
                    stdio: 'pipe',
                    stderr: 'pipe'
                });
                
                // Parse the inspect output for constraint information
                const lines = inspectResult.split('\n');
                for (const line of lines) {
                    if (line.includes('constraints:')) {
                        const constraintMatch = line.match(/constraints:\s*(\d+)/);
                        if (constraintMatch) {
                            const constraintCount = constraintMatch[1];
                            constraintInfo = `Constraints:${constraintCount} R1CS:${r1csSize}`;
                            console.log(`  📊 Constraints: ${constraintCount}`);
                            console.log(`  📊 R1CS Size: ${r1csSize}`);
                            break;
                        }
                    }
                }
                
                if (constraintInfo === "No constraint data available") {
                    // Fallback: estimate constraints from R1CS file size
                    const estimatedConstraints = Math.floor(stats.size / 100); // Rough estimate
                    constraintInfo = `Est_Constraints:${estimatedConstraints} R1CS:${r1csSize}`;
                    console.log(`  📊 Estimated Constraints: ${estimatedConstraints} (from R1CS size)`);
                    console.log(`  📊 R1CS Size: ${r1csSize}`);
                }
                
            } catch (inspectError) {
                // Fallback: estimate constraints from R1CS file size
                const estimatedConstraints = Math.floor(stats.size / 100); // Rough estimate
                constraintInfo = `Est_Constraints:${estimatedConstraints} R1CS:${r1csSize}`;
                console.log(`  📊 Estimated Constraints: ${estimatedConstraints} (from R1CS size)`);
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
        
        // Clean up temporary files
        try {
            if (fs.existsSync("out.r1cs")) fs.unlinkSync("out.r1cs");
            if (fs.existsSync("out")) fs.unlinkSync("out");
            if (fs.existsSync("out_js")) execSync(`rm -rf out_js`);
            if (fs.existsSync("out_cpp")) execSync(`rm -rf out_cpp`);
            console.log("  🧹 Temporary files cleaned up");
        } catch (cleanupError) {
            console.log("  ⚠️ Could not clean up all temporary files");
        }
        
        // Record results
        const resultLine = `${circuitName},${description},${compileTime.toFixed(3)},SUCCESS,${constraintInfo},${circuitSize}`;
        fs.appendFileSync('results/zokrates_edge_case_results.csv', resultLine + '\n');
        
    } catch (error) {
        console.log("  ❌ Compilation failed");
        
        // Even if compilation fails, try to copy any existing files to output directory
        try {
            const outputDir = `output/${circuitName}_output`;
            if (!fs.existsSync(outputDir)) {
                fs.mkdirSync(outputDir, { recursive: true });
            }
            
            // Copy any existing files that might have been generated before failure
            if (fs.existsSync("out.r1cs")) {
                fs.copyFileSync("out.r1cs", `${outputDir}/out.r1cs`);
            }
            if (fs.existsSync("out")) {
                fs.copyFileSync("out", `${outputDir}/out`);
            }
            if (fs.existsSync("out_js")) {
                execSync(`cp -r out_js ${outputDir}/`);
            }
            if (fs.existsSync("out_cpp")) {
                execSync(`cp -r out_cpp ${outputDir}/`);
            }
            
            console.log(`  📁 Any existing files copied to ${outputDir}/`);
        } catch (copyError) {
            console.log("  ⚠️ Could not copy files to output directory");
        }
        
        const resultLine = `${circuitName},${description},FAILED,ERROR,ERROR,ERROR`;
        fs.appendFileSync('results/zokrates_edge_case_results.csv', resultLine + '\n');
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
fs.writeFileSync('results/zokrates_edge_case_results.csv', header + '\n');

// Main execution
async function main() {
    try {
        // Test field overflow edge case
        await measureCircuit("field_overflow", "Field Overflow Edge Cases");
        
        // Test loop constraint infinity edge case
        await measureCircuit("loop_constraint_infinity", "Loop Constraint Infinity Edge Cases");
        
        // Test division by zero edge case
        await measureCircuit("division_by_zero", "Division by Zero Edge Cases");
        
        console.log("=======================================");
        console.log("📊 ZoKrates Edge Case Comparison Complete!");
        console.log("");
        console.log("📁 Results saved to: results/zokrates_edge_case_results.csv");
        console.log("📁 Field overflow output: output/field_overflow_output/");
        console.log("📁 Loop constraint infinity output: output/loop_constraint_infinity_output/");
        console.log("📁 Division by zero output: output/division_by_zero_output/");
        
    } catch (error) {
        console.error("❌ Error during execution:", error.message);
        process.exit(1);
    }
}

// Run the main function
main();
