#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log("🚀 ZKP Language Primitive Tests - Master Runner");
console.log("===============================================");
console.log("This script will run primitive tests for all three ZKP languages:");
console.log("• Circom");
console.log("• Noir");
console.log("• ZoKrates");
console.log("");

// Configuration
const config = {
    workingDir: process.cwd(),
    languages: ['circom', 'noir', 'zokrates']
};

// Helper function to run commands with error handling
function runCommand(command, description, cwd = null) {
    console.log(`\n🔧 ${description}`);
    console.log(`   Command: ${command}`);
    
    try {
        const options = {
            stdio: 'inherit',
            cwd: cwd || config.workingDir
        };
        execSync(command, options);
        console.log(`   ✅ ${description} completed successfully`);
        return true;
    } catch (error) {
        console.error(`   ❌ ${description} failed:`, error.message);
        return false;
    }
}

// Helper function to check if script exists
function scriptExists(language) {
    const scriptPath = path.join(config.workingDir, language, 'setup_and_test.js');
    return fs.existsSync(scriptPath);
}

// Helper function to run language-specific test
async function runLanguageTest(language) {
    console.log(`\n${'='.repeat(60)}`);
    console.log(`🚀 Running ${language.toUpperCase()} Primitive Tests`);
    console.log(`${'='.repeat(60)}`);
    
    const scriptPath = path.join(config.workingDir, language, 'setup_and_test.js');
    
    if (!scriptExists(language)) {
        console.error(`   ❌ ${language} test script not found at: ${scriptPath}`);
        return false;
    }
    
    // Change to language directory and run the script
    const languageDir = path.join(config.workingDir, language);
    
    try {
        process.chdir(languageDir);
        console.log(`   📁 Changed to directory: ${languageDir}`);
        
        // Run the language-specific test script
        if (runCommand(`node setup_and_test.js`, `Running ${language} primitive tests`)) {
            console.log(`   ✅ ${language} tests completed successfully`);
            return true;
        } else {
            console.log(`   ❌ ${language} tests failed`);
            return false;
        }
    } catch (error) {
        console.error(`   ❌ Error running ${language} tests:`, error.message);
        return false;
    } finally {
        // Return to original directory
        process.chdir(config.workingDir);
    }
}

// Main execution function
async function main() {
    console.log("\n📋 Checking available test scripts...");
    
    const availableLanguages = [];
    const missingLanguages = [];
    
    for (const language of config.languages) {
        if (scriptExists(language)) {
            availableLanguages.push(language);
            console.log(`   ✅ ${language} test script found`);
        } else {
            missingLanguages.push(language);
            console.log(`   ❌ ${language} test script missing`);
        }
    }
    
    if (availableLanguages.length === 0) {
        console.error("\n❌ No test scripts found!");
        console.log("Please ensure the following files exist:");
        for (const language of config.languages) {
            console.log(`   • primitive_tests/${language}/setup_and_test.js`);
        }
        process.exit(1);
    }
    
    console.log(`\n📊 Found ${availableLanguages.length} out of ${config.languages.length} test scripts`);
    
    if (missingLanguages.length > 0) {
        console.log("\n⚠️  Missing test scripts:");
        for (const language of missingLanguages) {
            console.log(`   • ${language}`);
        }
        console.log("   These will be skipped.");
    }
    
    // Ask user which languages to test
    console.log("\n🤔 Which languages would you like to test?");
    console.log("Options:");
    console.log("   • 'all' - Run all available languages");
    console.log("   • 'circom' - Run only Circom tests");
    console.log("   • 'noir' - Run only Noir tests");
    console.log("   • 'zokrates' - Run only ZoKrates tests");
    console.log("   • 'skip' - Skip all tests");
    
    // For now, we'll run all available languages
    // In a real implementation, you could add user input here
    const languagesToTest = availableLanguages;
    
    console.log(`\n🚀 Running tests for: ${languagesToTest.join(', ')}`);
    
    // Run tests for each selected language
    const results = {};
    
    for (const language of languagesToTest) {
        console.log(`\n${'='.repeat(60)}`);
        console.log(`🎯 Testing ${language.toUpperCase()}`);
        console.log(`${'='.repeat(60)}`);
        
        const startTime = Date.now();
        const success = await runLanguageTest(language);
        const endTime = Date.now();
        const duration = ((endTime - startTime) / 1000).toFixed(2);
        
        results[language] = {
            success,
            duration: `${duration}s`
        };
        
        console.log(`\n📊 ${language.toUpperCase()} Test Results:`);
        console.log(`   Status: ${success ? '✅ PASSED' : '❌ FAILED'}`);
        console.log(`   Duration: ${duration}s`);
    }
    
    // Summary
    console.log(`\n${'='.repeat(60)}`);
    console.log("📊 FINAL TEST SUMMARY");
    console.log(`${'='.repeat(60)}`);
    
    let totalPassed = 0;
    let totalFailed = 0;
    
    for (const [language, result] of Object.entries(results)) {
        const status = result.success ? '✅ PASSED' : '❌ FAILED';
        console.log(`${language.toUpperCase().padEnd(10)}: ${status.padEnd(12)} (${result.duration})`);
        
        if (result.success) {
            totalPassed++;
        } else {
            totalFailed++;
        }
    }
    
    console.log(`\n📈 Overall Results:`);
    console.log(`   Total Tests: ${Object.keys(results).length}`);
    console.log(`   Passed: ${totalPassed}`);
    console.log(`   Failed: ${totalFailed}`);
    console.log(`   Success Rate: ${((totalPassed / Object.keys(results).length) * 100).toFixed(1)}%`);
    
    if (totalFailed === 0) {
        console.log("\n🎉 All tests passed successfully!");
    } else {
        console.log(`\n⚠️  ${totalFailed} test(s) failed. Check the output above for details.`);
    }
    
    console.log("\n📁 Generated files and results:");
    for (const language of availableLanguages) {
        const languageDir = path.join(config.workingDir, language);
        if (fs.existsSync(languageDir)) {
            console.log(`   • ${language.toUpperCase()}: ${languageDir}/`);
        }
    }
    
    console.log("\n🔗 Next steps:");
    console.log("   • Review the generated files and results");
    console.log("   • Check for any compilation errors or warnings");
    console.log("   • Verify that proofs and verification keys were generated correctly");
    console.log("   • Compare performance across different languages");
}

// Run the main function
if (require.main === module) {
    main().catch(error => {
        console.error('\n❌ Fatal error:', error);
        process.exit(1);
    });
}

module.exports = { main, runLanguageTest, results: {} };
