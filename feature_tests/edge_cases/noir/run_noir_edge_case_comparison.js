#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log("🔍 Noir Edge Case Comparison Study");
console.log("===================================");
console.log("Comparing Edge Case Handling Approaches");
console.log("Testing: Field Overflow, Loop Constraint Infinity, Division by Zero");
console.log("");

// Create output directories
if (!fs.existsSync('results')) {
    fs.mkdirSync('results', { recursive: true });
}

// Function to measure compilation metrics
async function measureCircuit(circuitName, description) {
    console.log(`=== Testing ${description} ===`);
    console.log(`Circuit: ${circuitName}`);
    
    // Store current directory
    const currentDir = process.cwd();
    
    try {
        // Change to the package directory
        const packageDir = path.join(currentDir, circuitName);
        if (!fs.existsSync(packageDir)) {
            throw new Error(`Package directory ${packageDir} does not exist`);
        }
        
        process.chdir(packageDir);
        console.log(`  📁 Changed to package directory: ${packageDir}`);
        
        // Measure compilation time
        console.log("  Measuring compilation time...");
        const startTime = process.hrtime.bigint();
        
        try {
            // Run nargo check
            execSync(`nargo check --package ${circuitName}`, { 
                stdio: 'pipe',
                stderr: 'pipe'
            });
            
            const endTime = process.hrtime.bigint();
            const compileTime = Number(endTime - startTime) / 1000000000; // Convert to seconds
            console.log("  ✅ Compilation successful");
            
            // Get constraint count and other metrics using nargo info
            console.log("  📊 Analyzing constraints...");
            try {
                const infoResult = execSync(`nargo info --package ${circuitName}`, { 
                    encoding: 'utf8',
                    stdio: 'pipe'
                });
                console.log("  ✅ Constraint analysis successful");
                
                // Extract meaningful constraint information from the table
                const lines = infoResult.split('\n');
                let constraintInfo = "No constraint data found";
                
                // Look for the data row (contains actual numbers, not headers)
                for (const line of lines) {
                    // Skip header lines and empty lines
                    if (line.includes('|') && !line.includes('Package') && !line.includes('---') && line.trim()) {
                        // Extract the data from the pipe-separated values
                        const parts = line.split('|').map(part => part.trim()).filter(part => part);
                        if (parts.length >= 5) {
                            const packageName = parts[0];
                            const functionName = parts[1];
                            const expressionWidth = parts[2];
                            const acirOpcodeCount = parts[3];
                            const brilligOpcodeCount = parts[4];
                            
                            // Create meaningful constraint summary
                            constraintInfo = `ACIR:${acirOpcodeCount} Brillig:${brilligOpcodeCount} Width:${expressionWidth}`;
                            console.log(`  📊 Package: ${packageName}, Function: ${functionName}`);
                            console.log(`  📊 ACIR Opcodes: ${acirOpcodeCount}, Brillig Opcodes: ${brilligOpcodeCount}`);
                            console.log(`  📊 Expression Width: ${expressionWidth}`);
                            break;
                        }
                    }
                }
                
                // Compile to artifacts for file size analysis
                try {
                    execSync(`nargo compile --package ${circuitName}`, { 
                        stdio: 'pipe',
                        stderr: 'pipe'
                    });
                    console.log("  ✅ Artifacts generated");
                    
                    // Get file sizes
                    console.log("  📁 Measuring file sizes...");
                    let jsonSize = "N/A";
                    let targetDirSize = "N/A";
                    
                    const jsonPath = `target/${circuitName}.json`;
                    if (fs.existsSync(jsonPath)) {
                        const stats = fs.statSync(jsonPath);
                        jsonSize = formatFileSize(stats.size);
                        console.log(`  JSON file size: ${jsonSize}`);
                    }
                    
                    if (fs.existsSync('target')) {
                        targetDirSize = getDirectorySize('target');
                        console.log(`  Target directory size: ${targetDirSize}`);
                    }
                    
                    // Record results
                    const resultLine = `${circuitName},${description},${compileTime.toFixed(3)},SUCCESS,${constraintInfo},${jsonSize},${targetDirSize}`;
                    fs.appendFileSync(path.join(currentDir, 'results/noir_edge_case_results.csv'), resultLine + '\n');
                    
                } catch (compileError) {
                    console.log("  ❌ Artifact generation failed");
                    const resultLine = `${circuitName},${description},${compileTime.toFixed(3)},ARTIFACT_ERROR,${constraintInfo},ERROR,ERROR`;
                    fs.appendFileSync(path.join(currentDir, 'results/noir_edge_case_results.csv'), resultLine + '\n');
                }
                
            } catch (infoError) {
                console.log("  ⚠️ Constraint analysis not available, using basic compilation");
                try {
                    execSync(`nargo compile --package ${circuitName}`, { 
                        stdio: 'pipe',
                        stderr: 'pipe'
                    });
                    console.log("  ✅ Artifacts generated");
                    
                    // Get file sizes
                    console.log("  📁 Measuring file sizes...");
                    let jsonSize = "N/A";
                    let targetDirSize = "N/A";
                    
                    const jsonPath = `target/${circuitName}.json`;
                    if (fs.existsSync(jsonPath)) {
                        const stats = fs.statSync(jsonPath);
                        jsonSize = formatFileSize(stats.size);
                        console.log(`  JSON file size: ${jsonSize}`);
                    }
                    
                    if (fs.existsSync('target')) {
                        targetDirSize = getDirectorySize('target');
                        console.log(`  Target directory size: ${targetDirSize}`);
                    }
                    
                    // Record results
                    const resultLine = `${circuitName},${description},${compileTime.toFixed(3)},SUCCESS,NO_CONSTRAINT_INFO,${jsonSize},${targetDirSize}`;
                    fs.appendFileSync(path.join(currentDir, 'results/noir_edge_case_results.csv'), resultLine + '\n');
                    
                } catch (compileError) {
                    console.log("  ❌ Artifact generation failed");
                    const resultLine = `${circuitName},${description},${compileTime.toFixed(3)},COMPILE_ERROR,NO_CONSTRAINT_INFO,ERROR,ERROR`;
                    fs.appendFileSync(path.join(currentDir, 'results/noir_edge_case_results.csv'), resultLine + '\n');
                }
            }
            
        } catch (error) {
            console.log("  ❌ Compilation failed");
            const resultLine = `${circuitName},${description},FAILED,ERROR,ERROR,ERROR,ERROR`;
            fs.appendFileSync(path.join(currentDir, 'results/noir_edge_case_results.csv'), resultLine + '\n');
        }
        
    } catch (error) {
        console.log(`  ❌ Error: ${error.message}`);
        const resultLine = `${circuitName},${description},ERROR,${error.message},ERROR,ERROR,ERROR`;
        fs.appendFileSync(path.join(currentDir, 'results/noir_edge_case_results.csv'), resultLine + '\n');
    } finally {
        // Always return to the original directory
        process.chdir(currentDir);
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
const header = "Circuit,Description,CompileTime,Status,ConstraintInfo,JSON_Size,Target_Dir_Size";
fs.writeFileSync('results/noir_edge_case_results.csv', header + '\n');

// Main execution
async function main() {
    try {
        // Test field overflow edge case
        await measureCircuit("field_overflow", "Field Overflow Edge Cases");
        
        // Test loop constraint infinity edge case
        await measureCircuit("loop_constraint_infinity", "Loop Constraint Infinity Edge Cases");
        
        // Test division by zero edge case
        await measureCircuit("division_by_zero", "Division by Zero Edge Cases");
        
        console.log("===================================");
        console.log("📊 Noir Edge Case Comparison Complete!");
        console.log("");
        console.log("📁 Results saved to: results/noir_edge_case_results.csv");
        console.log("📁 Field overflow output: field_overflow_output/");
        console.log("📁 Loop constraint infinity output: loop_constraint_infinity_output/");
        console.log("📁 Division by zero output: division_by_zero_output/");
    } catch (error) {
        console.error("❌ Error during execution:", error.message);
        process.exit(1);
    }
}

// Run the main function
main();
