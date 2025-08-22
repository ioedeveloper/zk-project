# Noir Basic Language Constructs Tests

## Overview

This directory contains tests for fundamental Noir language constructs, focusing on comparing different approaches to implementing the same functionality.

## Directory Structure

```
noir/
├── conditional_control_flow/     # Native if-else vs explicit constraints
├── loops/                        # For loops vs while loops vs recursion
├── arrays/                       # Array operations and indexing
├── arithmetic/                   # Basic arithmetic operations
├── boolean_logic/                # Boolean operations and comparisons
├── function_composition/         # Function composition patterns
└── README.md                     # This file
```

## Test Categories

### 1. Conditional Control Flow
- **Native If-Else**: Using Noir's built-in if-else statements
- **Explicit Constraints**: Using assert_eq and manual constraint logic
- **Comparison**: Constraint count, compilation time, readability

### 2. Loop Constructs
- **For Loops**: Standard Noir for loops
- **While Loops**: While loop constructs
- **Recursion**: Recursive function approaches
- **Comparison**: Constraint efficiency, code maintainability

### 3. Array Operations
- **Static Arrays**: Fixed-size array operations
- **Dynamic Arrays**: Variable-size array handling
- **Array Slicing**: Subarray operations
- **Comparison**: Memory usage, constraint generation

### 4. Arithmetic Operations
- **Basic Operations**: Addition, subtraction, multiplication
- **Field Operations**: Field arithmetic and modular operations
- **Optimized Operations**: Using built-in optimizations
- **Comparison**: Constraint count, compilation efficiency

### 5. Boolean Logic
- **Native Booleans**: Boolean logic using native operators
- **Field Booleans**: Boolean logic using field arithmetic
- **Comparison**: Constraint efficiency, readability

### 6. Function Composition
- **Simple Functions**: Basic function definitions
- **Complex Functions**: Nested function structures
- **Generic Functions**: Type-parameterized functions
- **Comparison**: Compilation overhead, maintainability

## Testing Methodology

### Metrics Measured
- **Compilation Time**: Time to compile each approach
- **Constraint Count**: Total constraint counts
- **Function Count**: Number of functions generated
- **File Sizes**: Compiled output sizes
- **Compilation Success**: Success/failure rates

### Test Process
1. **Implementation**: Create different approaches for same functionality
2. **Compilation**: Compile each approach with detailed metrics
3. **Analysis**: Compare constraint counts and file sizes
4. **Documentation**: Record findings and recommendations

## Expected Outcomes

1. **Best Practices**: Identify most efficient approaches for each construct
2. **Performance Insights**: Understand constraint generation patterns
3. **Code Quality**: Balance between efficiency and maintainability
4. **Language Understanding**: Deep dive into Noir's capabilities

## Usage

Each subdirectory contains:
- **Implementation files**: Different approaches to test
- **Test scripts**: Automated testing and comparison
- **Results**: Compilation metrics and analysis
- **README**: Specific documentation for that construct

## Next Steps

- [ ] Conditional Control Flow
- [ ] Loops and Iteration
- [ ] Array Operations
- [ ] Arithmetic Operations
- [ ] Boolean Logic
- [ ] Function Composition
