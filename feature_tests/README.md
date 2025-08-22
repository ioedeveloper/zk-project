# ZKP Language Feature Tests

## Overview

This directory contains comprehensive testing and comparison of basic language constructs across three Zero-Knowledge Proof (ZKP) languages: **Circom**, **Noir**, and **ZoKrates**. The tests focus on constraint-based and compilation benchmarking to understand language capabilities and best practices.

## Directory Structure

```
feature_tests/
├── basic_constructs/              # Same-language construct comparisons
│   ├── circom/                    # Circom: arithmetic vs component approaches
│   ├── noir/                      # Noir: native vs explicit constraint approaches
│   └── zokrates/                  # ZoKrates: arithmetic vs helper function approaches
├── cross_language_comparison/     # Cross-language feature comparisons
│   ├── conditional_control_flow/  # If-else logic across languages
│   ├── loops/                     # Loop constructs across languages
│   ├── hash_functions/            # Hash function implementations
│   └── arithmetic_operations/     # Basic arithmetic across languages
└── README.md                      # This file
```

## Test Categories

### 1. Basic Language Constructs Tests
**Purpose**: Compare different approaches within the same language for implementing the same functionality.

#### **Circom Tests**
- **Conditional Control Flow**: Arithmetic constraints vs. component composition
- **Loops**: For loops vs. manual unrolling
- **Arrays**: Static vs. dynamic array operations
- **Arithmetic**: Basic vs. optimized operations
- **Boolean Logic**: Arithmetic vs. component-based booleans
- **Component Composition**: Simple vs. complex component structures

#### **Noir Tests**
- **Conditional Control Flow**: Native if-else vs. explicit constraints
- **Loops**: For loops vs. while loops vs. recursion
- **Arrays**: Static vs. dynamic array handling
- **Arithmetic**: Field operations and optimizations
- **Boolean Logic**: Native vs. field-based booleans
- **Function Composition**: Simple vs. complex function structures

#### **ZoKrates Tests**
- **Conditional Control Flow**: Arithmetic constraints vs. helper functions
- **Loops**: For loops vs. manual unrolling vs. recursion
- **Arrays**: Array operations and transformations
- **Arithmetic**: Field arithmetic operations
- **Boolean Logic**: Arithmetic vs. helper-based booleans
- **Function Composition**: Function chaining and composition

### 2. Cross-Language Comparison Tests
**Purpose**: Compare the same functionality across different ZKP languages.

#### **Conditional Control Flow**
- **Simple Conditionals**: `if condition then a + b else a - b`
- **Nested Conditionals**: Complex nested if-else logic
- **Multiple Paths**: Boolean combinations and multiple conditions

#### **Loop Constructs**
- **For Loops**: Standard loop implementations
- **Manual Unrolling**: Explicit loop unrolling approaches
- **Recursion**: Recursive function implementations

#### **Hash Functions**
- **SHA256**: Standard hash function implementations
- **Custom Hashes**: Custom hash function designs
- **Hash Chains**: Sequential hash operations

#### **Arithmetic Operations**
- **Basic Operations**: Addition, subtraction, multiplication
- **Field Operations**: Modular arithmetic and field operations
- **Optimizations**: Built-in optimizations and custom optimizations

## Testing Methodology

### **Metrics Measured**
- **Compilation Time**: Time to compile each approach
- **Constraint Count**: Total linear and non-linear constraints
- **Template/Function Count**: Number of components/functions generated
- **Wire Count**: Number of wires in generated circuits
- **File Sizes**: R1CS, WASM, and other output file sizes
- **Compilation Success**: Success/failure rates and error types

### **Test Process**
1. **Implementation**: Create different approaches for same functionality
2. **Compilation**: Compile each approach with detailed metrics collection
3. **Analysis**: Compare constraint counts, file sizes, and compilation metrics
4. **Documentation**: Record findings, recommendations, and best practices

### **No Runtime Testing**
- **No Proof Generation**: Focus on compilation and constraint analysis
- **No Witness Computation**: Static analysis only
- **No Proof Verification**: Compile-time metrics only

## Expected Outcomes

### **Technical Insights**
1. **Constraint Efficiency**: Which approaches generate fewest constraints
2. **Compilation Performance**: Which approaches compile fastest
3. **Code Quality**: Balance between efficiency and maintainability
4. **Language Capabilities**: What each language does best

### **Best Practices**
1. **Approach Selection**: When to use which approach
2. **Language Selection**: Which language for which use case
3. **Optimization Strategies**: How to optimize for constraints vs. readability
4. **Code Organization**: Best practices for maintainable ZKP code

### **Comparative Analysis**
1. **Language Strengths**: Unique advantages of each language
2. **Language Limitations**: What each language struggles with
3. **Migration Paths**: How to port between languages
4. **Hybrid Approaches**: Combining languages for optimal results

## Usage

### **Running Individual Tests**
```bash
# Test Circom conditional control flow
cd basic_constructs/circom/conditional_control_flow
./run_comparison.sh

# Test Noir conditional control flow
cd basic_constructs/noir/conditional_control_flow
nargo check
nargo compile

# Test ZoKrates conditional control flow
cd basic_constructs/zokrates/conditional_control_flow
zokrates compile -i conditional_control_flow.zok
```

### **Running Cross-Language Comparisons**
```bash
# Compare conditional control flow across languages
cd cross_language_comparison/conditional_control_flow
./run_cross_language_comparison.sh
```

### **Viewing Results**
- **Individual Results**: Each test directory contains its own results
- **Comparison Reports**: Cross-language comparisons generate summary reports
- **Metrics Database**: Centralized collection of all test metrics

## Contributing

### **Adding New Tests**
1. **Create Implementation**: Add new approaches to existing test categories
2. **Update Test Scripts**: Modify test scripts to include new approaches
3. **Document Results**: Add findings to README and results files
4. **Update Comparisons**: Include new approaches in cross-language comparisons

### **Adding New Categories**
1. **Define Scope**: Clearly define what the new category tests
2. **Create Structure**: Set up directory structure and README
3. **Implement Tests**: Create test implementations for all languages
4. **Add to Comparisons**: Include in cross-language comparison framework

## Dependencies

- **Circom**: Version 2.1.5 or higher
- **Noir**: Latest stable version
- **ZoKrates**: Latest stable version
- **Bash**: For running test scripts
- **Standard Unix tools**: `ls`, `du`, `grep`, `awk`

## Status

- [x] **Directory Structure**: Complete
- [x] **Circom Conditional Control Flow**: Complete
- [ ] **Noir Conditional Control Flow**: In Progress
- [ ] **ZoKrates Conditional Control Flow**: In Progress
- [ ] **Cross-Language Comparisons**: Planned
- [ ] **Additional Construct Tests**: Planned

---

**Project**: ZKP Language Feature Tests  
**Objective**: Comprehensive language construct analysis and comparison  
**Focus**: Constraint-based and compilation benchmarking  
**Status**: Active Development
