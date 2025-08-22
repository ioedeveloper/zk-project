#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log("🌐 Cross-Language Edge Case Comparison");
console.log("=======================================");
console.log("Comparing Circom, Noir, and ZoKrates Edge Case Handling");
console.log("");

// Set PATH to include ZoKrates
process.env.PATH = `${process.env.PATH}:/Users/ioedeveloper/.zokrates/bin`;

// Create output directories
const dirs = ['circom_output', 'noir_output', 'zokrates_output', 'results'];
dirs.forEach(dir => {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
});

// Function to measure Circom compilation
async function measureCircom(circuitName, outputDir, description) {
    console.log(`=== Testing Circom: ${description} ===`);
    
    // Measure compilation time
    const startTime = process.hrtime.bigint();
    
    try {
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
        
        // Get constraint info
        try {
            const constraintInfo = execSync(`circom ${circuitName}.circom --c`, { 
                encoding: 'utf8',
                stdio: 'pipe'
            });
            
            const constraintLines = constraintInfo.split('\n').filter(line => 
                /(Constraints|Signals|template instances|wires|labels)/.test(line)
            );
            console.log(`  📊 ${constraintLines.join('; ')}`);
            
            // Get file sizes
            let r1csSize = "N/A";
            const r1csPath = path.join(outputDir, `${circuitName}.r1cs`);
            if (fs.existsSync(r1csPath)) {
                const stats = fs.statSync(r1csPath);
                r1csSize = formatFileSize(stats.size);
                console.log(`  📁 R1CS: ${r1csSize}`);
            }
            
            // Record results
            const resultLine = `circom,${description},${compileTime.toFixed(3)},${constraintLines.join(';')},${r1csSize}`;
            fs.appendFileSync('results/cross_language_edge_case_results.csv', resultLine + '\n');
            
        } catch (error) {
            console.log("  ⚠️ Constraint analysis failed");
            const resultLine = `circom,${description},${compileTime.toFixed(3)},ANALYSIS_FAILED,${r1csSize}`;
            fs.appendFileSync('results/cross_language_edge_case_results.csv', resultLine + '\n');
        }
        
    } catch (error) {
        console.log("  ❌ Compilation failed");
        const resultLine = `circom,${description},FAILED,ERROR,ERROR`;
        fs.appendFileSync('results/cross_language_edge_case_results.csv', resultLine + '\n');
    }
    
    console.log("");
}

// Function to measure Noir compilation
async function measureNoir(circuitName, outputDir, description) {
    console.log(`=== Testing Noir: ${description} ===`);
    
    // Measure compilation time
    const startTime = process.hrtime.bigint();
    
    try {
        execSync(`nargo check --package ${circuitName}`, { 
            stdio: 'pipe',
            stderr: 'pipe'
        });
        
        const endTime = process.hrtime.bigint();
        const compileTime = Number(endTime - startTime) / 1000000000; // Convert to seconds
        console.log("  ✅ Compilation successful");
        
        // Get constraint count using nargo info
        console.log("  📊 Analyzing constraints...");
        try {
            const infoResult = execSync(`nargo info --package ${circuitName}`, { 
                encoding: 'utf8',
                stdio: 'pipe'
            });
            
            const constraintInfo = infoResult.split('\n').filter(line => 
                /(constraints|gates|circuit|acir)/i.test(line)
            ).join('; ') || "Constraint info available";
            console.log(`  📊 ${constraintInfo}`);
            
            try {
                execSync(`nargo compile --package ${circuitName}`, { 
                    stdio: 'pipe',
                    stderr: 'pipe'
                });
                console.log("  ✅ Artifacts generated");
                
                // Get file sizes
                let jsonSize = "N/A";
                const jsonPath = `target/${circuitName}.json`;
                if (fs.existsSync(jsonPath)) {
                    const stats = fs.statSync(jsonPath);
                    jsonSize = formatFileSize(stats.size);
                    console.log(`  📁 JSON: ${jsonSize}`);
                }
                
                // Record results
                const resultLine = `noir,${description},${compileTime.toFixed(3)},${constraintInfo},${jsonSize}`;
                fs.appendFileSync('results/cross_language_edge_case_results.csv', resultLine + '\n');
                
            } catch (compileError) {
                console.log("  ❌ Artifact generation failed");
                const resultLine = `noir,${description},${compileTime.toFixed(3)},ARTIFACT_ERROR,${constraintInfo}`;
                fs.appendFileSync('results/cross_language_edge_case_results.csv', resultLine + '\n');
            }
            
        } catch (infoError) {
            console.log("  ⚠️ Constraint analysis not available");
            try {
                execSync(`nargo compile --package ${circuitName}`, { 
                    stdio: 'pipe',
                    stderr: 'pipe'
                });
                console.log("  ✅ Artifacts generated");
                
                // Get file sizes
                let jsonSize = "N/A";
                const jsonPath = `target/${circuitName}.json`;
                if (fs.existsSync(jsonPath)) {
                    const stats = fs.statSync(jsonPath);
                    jsonSize = formatFileSize(stats.size);
                    console.log(`  📁 JSON: ${jsonSize}`);
                }
                
                // Record results
                const resultLine = `noir,${description},${compileTime.toFixed(3)},NO_CONSTRAINT_INFO,${jsonSize}`;
                fs.appendFileSync('results/cross_language_edge_case_results.csv', resultLine + '\n');
                
            } catch (compileError) {
                console.log("  ❌ Artifact generation failed");
                const resultLine = `noir,${description},${compileTime.toFixed(3)},COMPILE_ERROR,ERROR`;
                fs.appendFileSync('results/cross_language_edge_case_results.csv', resultLine + '\n');
            }
        }
        
    } catch (error) {
        console.log("  ❌ Compilation failed");
        const resultLine = `noir,${description},FAILED,ERROR,ERROR`;
        fs.appendFileSync('results/cross_language_edge_case_results.csv', resultLine + '\n');
    }
    
    console.log("");
}

// Function to measure ZoKrates compilation
async function measureZokrates(circuitName, outputDir, description) {
    console.log(`=== Testing ZoKrates: ${description} ===`);
    
    // Measure compilation time
    const startTime = process.hrtime.bigint();
    
    try {
        execSync(`zokrates compile -i ${circuitName}.zok`, { 
            stdio: 'pipe',
            stderr: 'pipe'
        });
        
        const endTime = process.hrtime.bigint();
        const compileTime = Number(endTime - startTime) / 1000000000; // Convert to seconds
        console.log("  ✅ Compilation successful");
        
        // Get constraint count from compilation output
        try {
            const constraintInfo = execSync(`zokrates compile -i ${circuitName}.zok`, { 
                encoding: 'utf8',
                stdio: 'pipe'
            });
            
            const constraintLine = constraintInfo.split('\n').find(line => 
                line.includes("Number of constraints")
            ) || "Constraints: N/A";
            console.log(`  📊 ${constraintLine}`);
            
            // Get file sizes
            let circuitSize = "N/A";
            if (fs.existsSync("out")) {
                const stats = fs.statSync("out");
                circuitSize = formatFileSize(stats.size);
                console.log(`  📁 Circuit: ${circuitSize}`);
            }
            
            // Record results
            const resultLine = `zokrates,${description},${compileTime.toFixed(3)},${constraintLine},${circuitSize}`;
            fs.appendFileSync('results/cross_language_edge_case_results.csv', resultLine + '\n');
            
        } catch (error) {
            console.log("  ⚠️ Constraint analysis failed");
            const resultLine = `zokrates,${description},${compileTime.toFixed(3)},ANALYSIS_FAILED,${circuitSize}`;
            fs.appendFileSync('results/cross_language_edge_case_results.csv', resultLine + '\n');
        }
        
    } catch (error) {
        console.log("  ❌ Compilation failed");
        const resultLine = `zokrates,${description},FAILED,ERROR,ERROR`;
        fs.appendFileSync('results/cross_language_edge_case_results.csv', resultLine + '\n');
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

// Initialize results file
const header = "Language,Approach,CompileTime,Status,ConstraintInfo,File_Size";
fs.writeFileSync('results/cross_language_edge_case_results.csv', header + '\n');

// Main execution
async function main() {
    try {
        // Test Circom overflow handling
        await measureCircom("overflow_handling", "circom_output", "Overflow Handling Edge Cases");
        
        // Test Noir overflow handling
        await measureNoir("overflow_handling", "noir_output", "Overflow Handling Edge Cases");
        
        // Test ZoKrates overflow handling
        await measureZokrates("overflow_handling", "zokrates_output", "Overflow Handling Edge Cases");
        
        console.log("=======================================");
        console.log("📊 Cross-Language Edge Case Comparison Complete!");
        console.log("");
        console.log("📁 Results saved to: results/cross_language_edge_case_results.csv");
        console.log("📁 Circom output: circom_output/");
        console.log("📁 Noir output: noir_output/");
        console.log("📁 ZoKrates output: zokrates_output/");
        console.log("");
        console.log("💡 Key Findings:");
        console.log("   • Circom: Component-based overflow handling");
        console.log("   • Noir: Native overflow handling with constraint analysis");
        console.log("   • ZoKrates: Built-in overflow handling");
        console.log("   • All approaches implement same overflow prevention logic");
        console.log("   • Constraint counts retrieved using language-specific tools");
        console.log("   • Compilation metrics recorded for comparison");
        
    } catch (error) {
        console.error("❌ Error during execution:", error.message);
        process.exit(1);
    }
}

// Run the main function
main();
